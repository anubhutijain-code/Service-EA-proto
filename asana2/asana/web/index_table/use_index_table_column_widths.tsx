import * as Immutable from "immutable";
import { useCallback, useMemo, useRef, useState, useTransition } from "react";
export type IndexTableColumnWidthConfig = {
    fixedWidth: number;
} | {
    minWidth: number;
};
export type UseIndexTableColumnWidthsAttrs = {
    columnsConfig: IndexTableColumnWidthConfig[];
    gutterWidth: number;
};
export type UseIndexTableColumnWidthsResult = {
    columnWidths: Immutable.List<number>;
    onCheckPosition: (target: HTMLElement) => void;
};
export const useIndexTableColumnWidths = ({ columnsConfig, gutterWidth, }: UseIndexTableColumnWidthsAttrs): UseIndexTableColumnWidthsResult => {
    const [clientWidth, setClientWidth] = useState(0);
    const [_, startTransition] = useTransition();
    const clientWidthRef = useRef(clientWidth);
    clientWidthRef.current = clientWidth;
    const onCheckPosition = useCallback((target: HTMLElement) => {
        if (clientWidthRef.current !== target.clientWidth) {
            startTransition(() => {
                setClientWidth(target.clientWidth);
            });
        }
    }, []);
    const columnWidths = useMemo(() => {
        const minSpaceRequired = columnsConfig.reduce<number>((widthSoFar, columnConfig) => {
            return "fixedWidth" in columnConfig
                ? widthSoFar + columnConfig.fixedWidth
                : widthSoFar + columnConfig.minWidth;
        }, 0) +
            2 * gutterWidth;
        let numFlexibleColumnsRemaining = columnsConfig.filter(columnConfig => "minWidth" in columnConfig).length;
        let extraSpaceRemaining = clientWidth - minSpaceRequired;
        const distributedWidths = columnsConfig.map(columnConfig => {
            if ("fixedWidth" in columnConfig) {
                return columnConfig.fixedWidth;
            }
            else if (extraSpaceRemaining > 0) {
                const extraSpace = Math.floor(extraSpaceRemaining / numFlexibleColumnsRemaining);
                numFlexibleColumnsRemaining--;
                extraSpaceRemaining -= extraSpace;
                return columnConfig.minWidth + extraSpace;
            }
            else {
                return columnConfig.minWidth;
            }
        });
        return Immutable.List(distributedWidths);
    }, [clientWidth, columnsConfig, gutterWidth]);
    return useMemo(() => ({ columnWidths, onCheckPosition }), [columnWidths, onCheckPosition]);
};
