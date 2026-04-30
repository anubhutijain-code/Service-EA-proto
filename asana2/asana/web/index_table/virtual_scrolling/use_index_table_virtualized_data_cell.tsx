import type { IndexTableVirtualizedColumnsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_columns_state";
import type { TypesHTMLProps, TypesOptions } from "asana/web/ui/base/types";
import { useGridcellBase } from "asana/web/ui/grids/base/gridcell_base";
import type { MouseEventHandler } from "react";
export const useIndexTableVirtualizedDataCell = ({ columnIndex, rowIndex, onClick, virtualizedColumnsState, }: {
    columnIndex: number;
    rowIndex?: number;
    onClick?: MouseEventHandler;
    virtualizedColumnsState: IndexTableVirtualizedColumnsState;
}): TypesHTMLProps<TypesOptions<"div">> => {
    const positionAttributes = virtualizedColumnsState.getCellPositionAttributes(columnIndex);
    const gridCellBaseProps = useGridcellBase({
        state: virtualizedColumnsState.getGridState(),
        onClick,
        "aria-rowindex": rowIndex ? Math.floor(rowIndex) + 1 : undefined,
        "aria-colindex": Math.floor(columnIndex) + 1,
    });
    return {
        ...gridCellBaseProps,
        style: {
            position: positionAttributes.sticky ? "sticky" : "absolute",
            zIndex: positionAttributes.sticky ? "1" : undefined,
            left: positionAttributes.absoluteLeft,
            width: positionAttributes.width,
            height: virtualizedColumnsState.rowHeight,
        },
    };
};
