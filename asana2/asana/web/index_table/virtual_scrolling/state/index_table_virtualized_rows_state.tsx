import type { GridStateState } from "asana/web/ui/grids/state/grid_state";
export type IndexTableVirtualizedRowsState = {
    getAbsoluteTop: (rowIndex: number) => number;
    getGridState: () => GridStateState;
    width: number;
    rowHeight: 36 | 48;
};
