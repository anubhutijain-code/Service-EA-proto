import type { IndexTableVirtualizedRowsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_rows_state";
import type { HTMLAttributes } from "react";
export const useIndexTableVirtualizedHeaderRow = ({ virtualizedRowsState, }: {
    virtualizedRowsState?: IndexTableVirtualizedRowsState;
}): HTMLAttributes<HTMLElement> => {
    return virtualizedRowsState
        ? {
            style: {
                width: virtualizedRowsState.width,
            },
        }
        : {};
};
