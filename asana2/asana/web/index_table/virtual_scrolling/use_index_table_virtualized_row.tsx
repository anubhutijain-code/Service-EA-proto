import type { IndexTableVirtualizedRowsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_rows_state";
import type { TypesHTMLProps, TypesOptions } from "asana/web/ui/base/types";
import { useRowBase } from "asana/web/ui/grids/base/row_base";
import type { CSSProperties } from "react";
export const useIndexTableVirtualizedRow = ({ rowIndex, virtualizedRowsState, }: {
    rowIndex?: number;
    virtualizedRowsState: IndexTableVirtualizedRowsState;
}): TypesHTMLProps<TypesOptions<"div">> => {
    const rowBaseProps = useRowBase({ state: virtualizedRowsState.getGridState() });
    const rowIndexStyle: CSSProperties = rowIndex
        ? {
            position: "absolute",
            top: virtualizedRowsState.getAbsoluteTop(rowIndex),
        }
        : {};
    return virtualizedRowsState
        ? {
            ...rowBaseProps,
            style: {
                ...rowIndexStyle,
                width: virtualizedRowsState.width,
                height: virtualizedRowsState.rowHeight,
            },
        }
        : { ...rowBaseProps };
};
