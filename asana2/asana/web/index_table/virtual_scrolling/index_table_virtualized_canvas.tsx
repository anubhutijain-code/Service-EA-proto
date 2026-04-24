import type { IndexTableVirtualScrollingCanvasState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtual_scrolling_canvas_state";
import { pureComponent } from "luna/web/framework/pure_component";
export interface IndexTableVirtualizedCanvasProps {
    canvasState: IndexTableVirtualScrollingCanvasState;
}
export const IndexTableVirtualizedCanvas: React.FC<React.PropsWithChildren<IndexTableVirtualizedCanvasProps>> = pureComponent(({ canvasState, children }) => {
    const { height, width } = canvasState;
    return <div style={{ position: "relative", height, width }}>{children}</div>;
});
IndexTableVirtualizedCanvas.displayName = "IndexTableVirtualizedCanvas";
