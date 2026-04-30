import type { IndexTableVirtualScrollingCanvasState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtual_scrolling_canvas_state";
import { pureComponent } from "luna/web/framework/pure_component";
import * as Lists from "luna/web/tsutil/lists";
import type { ReactElement } from "react";
export interface IndexTableVirtualizedRowsProps {
    canvasState: IndexTableVirtualScrollingCanvasState;
    renderRow: (rowIndex: number) => ReactElement;
}
export const IndexTableVirtualizedRows: React.FC<IndexTableVirtualizedRowsProps> = pureComponent(({ canvasState, renderRow }) => {
    const { firstRowIndex, lastRowIndex } = canvasState;
    return (<>
                {Lists.range(lastRowIndex - firstRowIndex).map(rowIndex => {
            return renderRow(rowIndex + firstRowIndex);
        })}
            </>);
});
IndexTableVirtualizedRows.displayName = "IndexTableVirtualizedRows";
