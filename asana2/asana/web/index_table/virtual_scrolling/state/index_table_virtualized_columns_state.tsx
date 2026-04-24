import type { GridStateState } from "asana/web/ui/grids/state/grid_state";
export type IndexTableVirtualizedCellPositionAttributes = {
    absoluteLeft: number;
    sticky: boolean;
    width: number;
};
export type IndexTableVirtualizedColumnsState = {
    getCellPositionAttributes: (columnIndex: number) => IndexTableVirtualizedCellPositionAttributes;
    getGridState: () => GridStateState;
    columnCount: number;
    gutterWidth: number;
    firstColumnIndex: number;
    lastColumnIndex: number;
    clientWidth: number;
    stickyLeftColumnCount: number;
    stickyRightColumnCount: number;
    rowHeight: 36 | 48;
};
