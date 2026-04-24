import { IndexTableDataCellPresentation } from "asana/web/index_table/index_table_data_cell_presentation";
import type { IndexTableVirtualizedColumnsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_columns_state";
import { useIndexTableVirtualizedRowHeaderCell } from "asana/web/index_table/virtual_scrolling/use_index_table_virtualized_row_header_cell";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
interface IndexTableRowHeaderCellProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    columnIndex: number;
    rowIndex?: number;
    virtualizedColumnsState: IndexTableVirtualizedColumnsState;
}
export const IndexTableRowHeaderCell: React.FC<IndexTableRowHeaderCellProps> = pureComponent(({ columnIndex, rowIndex, virtualizedColumnsState, children, ...otherDomProps }) => {
    const virtualizedCellProps = useIndexTableVirtualizedRowHeaderCell({
        columnIndex,
        rowIndex,
        virtualizedColumnsState,
        ...otherDomProps,
    });
    return (<IndexTableDataCellPresentation {...virtualizedCellProps} columnIndex={columnIndex} columnCount={virtualizedColumnsState.columnCount} stickyRightColumnCount={virtualizedColumnsState.stickyRightColumnCount}>
                {children}
            </IndexTableDataCellPresentation>);
});
IndexTableRowHeaderCell.displayName = "IndexTableRowHeaderCell";
