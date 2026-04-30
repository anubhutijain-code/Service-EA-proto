import { extraColumnHorizontalBufferStrategy, extraScreenVerticalBufferStrategy, type IndexTableVirtualScrollingHorizontalBufferStrategy, type IndexTableVirtualScrollingVerticalBufferStrategy, } from "asana/web/index_table/virtual_scrolling/index_table_virtual_scrolling_buffer_strategies";
import { computeRowRenderWindow, expandAndSanitizeHorizontalColumnRange, } from "asana/web/index_table/virtual_scrolling/index_table_virtual_scrolling_render_window_helpers";
import type { IndexTableVirtualScrollingCanvasState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtual_scrolling_canvas_state";
import type { IndexTableVirtualizedCellPositionAttributes, IndexTableVirtualizedColumnsState, } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_columns_state";
import type { IndexTableVirtualizedRowsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_rows_state";
import { useVirtualizedGridState } from "asana/web/index_table/virtual_scrolling/state/virtualized_grid_state";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { GridStateProps, GridStateState } from "asana/web/ui/grids/state/grid_state";
import type { ScrollableEvent, ScrollableEventHandler, } from "asana/web/ui/scrollable/scrollable_types";
import type * as Immutable from "immutable";
import { useCallback, useMemo, useRef, useState, useTransition } from "react";
export type UseIndexTableVirtualScrollingHookProps = {
    firstRowOffset: number;
    rowHeight: 36 | 48;
    rowCount: number;
    columnWidths: Immutable.List<number>;
    gutterWidth: number;
    stickyLeftColumnCount: number;
    stickyRightColumnCount: 0 | 1;
    verticalBufferStrategy?: IndexTableVirtualScrollingVerticalBufferStrategy;
    horizontalBufferStrategy?: IndexTableVirtualScrollingHorizontalBufferStrategy;
    services: UiServiceSet;
} & GridStateProps;
export type UseIndexTableVirtualScrollingHookResult = {
    onScroll: ScrollableEventHandler;
    onCheckPosition: (target: HTMLElement) => void;
    canvasState: IndexTableVirtualScrollingCanvasState;
    virtualizedColumnsState: IndexTableVirtualizedColumnsState;
    virtualizedRowsState: IndexTableVirtualizedRowsState;
    gridState: GridStateState;
};
export const useIndexTableVirtualScrolling = ({ rowHeight, firstRowOffset, rowCount, columnWidths, stickyLeftColumnCount, stickyRightColumnCount, gutterWidth, verticalBufferStrategy = extraScreenVerticalBufferStrategy, horizontalBufferStrategy = extraColumnHorizontalBufferStrategy, services, }: UseIndexTableVirtualScrollingHookProps): UseIndexTableVirtualScrollingHookResult => {
    const [clientWidth, setClientWidth] = useState(0);
    const [clientHeight, setClientHeight] = useState(0);
    const [scrollTop, setScrollTop] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const gridState = useVirtualizedGridState({
        rows: rowCount,
        columns: columnWidths.size,
        services,
    });
    const gridStateRef = useRef(gridState);
    gridStateRef.current = gridState;
    const clientWidthRef = useRef(clientWidth);
    clientWidthRef.current = clientWidth;
    const clientHeightRef = useRef(clientHeight);
    clientHeightRef.current = clientHeight;
    const [_, startTransition] = useTransition();
    const onCheckPosition = useCallback((target: HTMLElement) => {
        if (clientWidthRef.current !== target.clientWidth ||
            clientHeightRef.current !== target.clientHeight) {
            startTransition(() => {
                setClientHeight(target.clientHeight);
                setClientWidth(target.clientWidth);
            });
        }
    }, []);
    const onScroll = useCallback((event: ScrollableEvent) => {
        startTransition(() => {
            setScrollLeft(event.currentTarget.scrollLeft);
            setScrollTop(event.currentTarget.scrollTop);
        });
    }, []);
    const getAbsoluteTop = useCallback((rowIndex: number) => {
        return rowIndex * rowHeight;
    }, [rowHeight]);
    const getGridState = useCallback(() => {
        return gridStateRef.current;
    }, []);
    const { firstRowIndex, lastRowIndex } = useMemo(() => {
        return computeRowRenderWindow({
            clientHeight,
            firstRowOffset,
            rowCount,
            rowHeight,
            scrollTop,
            verticalBufferStrategy,
        });
    }, [clientHeight, firstRowOffset, rowCount, rowHeight, scrollTop, verticalBufferStrategy]);
    const width = useMemo(() => {
        return (columnWidths.reduce((totalWidth, columnWidth) => {
            return totalWidth + columnWidth;
        }, 0) +
            2 * gutterWidth);
    }, [columnWidths, gutterWidth]);
    const virtualizedRowsState = useMemo(() => {
        return {
            getAbsoluteTop,
            getGridState,
            width,
            rowHeight,
        };
    }, [getAbsoluteTop, getGridState, rowHeight, width]);
    const virtualizedColumnsState = useMemo(() => {
        let firstColumnIndex: number | null = null;
        let lastColumnIndex: number | null = null;
        let leftOffset = gutterWidth;
        const positionAttributesByColumnIndex: IndexTableVirtualizedCellPositionAttributes[] = [];
        columnWidths.forEach((columnWidth, columnIndex) => {
            const isStickyRightColumn = columnIndex >= columnWidths.size - stickyRightColumnCount;
            positionAttributesByColumnIndex.push(isStickyRightColumn
                ? {
                    absoluteLeft: clientWidth - columnWidth - gutterWidth,
                    sticky: true,
                    width: columnWidth,
                }
                : {
                    absoluteLeft: leftOffset,
                    sticky: columnIndex < stickyLeftColumnCount,
                    width: columnWidth,
                });
            if (leftOffset >= scrollLeft && firstColumnIndex === null) {
                firstColumnIndex = Math.max(0, columnIndex - 1);
            }
            leftOffset += columnWidth;
            if (leftOffset >= scrollLeft + clientWidth && lastColumnIndex === null) {
                lastColumnIndex = columnIndex;
            }
        });
        const getCellPositionAttributes = (columnIndex: number) => {
            return positionAttributesByColumnIndex[columnIndex];
        };
        const columnCount = columnWidths.size;
        return {
            columnCount,
            gutterWidth,
            getCellPositionAttributes,
            getGridState,
            clientWidth,
            stickyLeftColumnCount,
            stickyRightColumnCount,
            rowHeight,
            ...expandAndSanitizeHorizontalColumnRange({
                clientWidth,
                columnCount,
                columnWidths,
                firstColumnIndex: firstColumnIndex ?? 0,
                horizontalBufferStrategy,
                lastColumnIndex: lastColumnIndex ?? columnCount - 1,
                scrollLeft,
            }),
        };
    }, [
        rowHeight,
        columnWidths,
        clientWidth,
        horizontalBufferStrategy,
        scrollLeft,
        stickyLeftColumnCount,
        stickyRightColumnCount,
        gutterWidth,
        getGridState,
    ]);
    const canvasState = useMemo(() => {
        return {
            height: rowHeight * rowCount,
            width,
            firstRowIndex,
            lastRowIndex,
        };
    }, [rowHeight, rowCount, firstRowIndex, lastRowIndex, width]);
    return {
        onScroll,
        onCheckPosition,
        virtualizedColumnsState,
        virtualizedRowsState,
        canvasState,
        gridState,
    };
};
