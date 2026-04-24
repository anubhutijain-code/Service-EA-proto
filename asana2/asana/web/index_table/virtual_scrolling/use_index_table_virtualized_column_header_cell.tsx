import type { IndexTableVirtualizedColumnsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_columns_state";
import type { TypesHTMLProps, TypesOptions } from "asana/web/ui/base/types";
import { useColumnheaderBase } from "asana/web/ui/grids/base/columnheader_base";
import type { MouseEventHandler } from "react";
export const useIndexTableVirtualizedColumnHeaderCell = ({ columnIndex, rowIndex, onClick, virtualizedColumnsState, sortDirection, }: {
    columnIndex: number;
    rowIndex?: number;
    onClick?: MouseEventHandler;
    virtualizedColumnsState: IndexTableVirtualizedColumnsState;
    sortDirection?: "ascending" | "descending";
}): TypesHTMLProps<TypesOptions<"div">> => {
    const positionAttributes = virtualizedColumnsState.getCellPositionAttributes(columnIndex);
    const gridCellBaseProps = useColumnheaderBase({
        state: virtualizedColumnsState.getGridState(),
        onClick,
        "aria-rowindex": rowIndex ? Math.floor(rowIndex) + 1 : undefined,
        "aria-colindex": Math.floor(columnIndex) + 1,
        sortDirection,
    });
    return {
        ...gridCellBaseProps,
        style: {
            position: positionAttributes.sticky ? "sticky" : "absolute",
            zIndex: positionAttributes.sticky ? "1" : undefined,
            left: positionAttributes.absoluteLeft,
            width: positionAttributes.width,
        },
    };
};
