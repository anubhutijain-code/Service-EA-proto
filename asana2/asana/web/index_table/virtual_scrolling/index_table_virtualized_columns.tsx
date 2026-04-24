import type { IndexTableVirtualizedColumnsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_columns_state";
import { pureComponent } from "luna/web/framework/pure_component";
import * as Lists from "luna/web/tsutil/lists";
import { useMemo, type CSSProperties, type ReactElement } from "react";
export interface IndexTableVirtualizedColumnsProps {
    columnsState: IndexTableVirtualizedColumnsState;
    renderCell: (columnIndex: number) => ReactElement;
    renderGutter: (style: CSSProperties) => ReactElement;
}
export const IndexTableVirtualizedColumns: React.FC<React.PropsWithChildren<IndexTableVirtualizedColumnsProps>> = pureComponent(({ columnsState, renderCell, renderGutter }) => {
    const { firstColumnIndex, lastColumnIndex, columnCount, clientWidth, stickyLeftColumnCount, stickyRightColumnCount, gutterWidth, } = columnsState;
    const renderedColumns: ReactElement[] = [];
    Lists.range(columnCount).forEach(columnIndex => {
        const isColumnSticky = columnsState.getCellPositionAttributes(columnIndex).sticky;
        const isColumnVisible = isColumnSticky || (columnIndex >= firstColumnIndex && columnIndex <= lastColumnIndex);
        if (isColumnVisible) {
            renderedColumns.push(renderCell(columnIndex));
        }
    });
    const maybeLeftGutter = useMemo(() => {
        return (stickyLeftColumnCount > 0 &&
            renderGutter({
                width: gutterWidth,
                zIndex: 1,
                position: "sticky",
                left: 0,
            }));
    }, [stickyLeftColumnCount, renderGutter, gutterWidth]);
    const maybeRightGutter = useMemo(() => {
        return (stickyRightColumnCount > 0 &&
            renderGutter({
                width: gutterWidth,
                zIndex: 1,
                position: "sticky",
                left: clientWidth - gutterWidth,
            }));
    }, [stickyRightColumnCount, clientWidth, renderGutter, gutterWidth]);
    return (<>
            {maybeLeftGutter}
            {...renderedColumns}
            {maybeRightGutter}
        </>);
});
IndexTableVirtualizedColumns.displayName = "IndexTableVirtualizedColumns";
