import { type Sort, SORT_DIRECTION } from "asana/web/index_table/index_table_constants";
import type { IndexTableVirtualizedColumnsState } from "asana/web/index_table/virtual_scrolling/state/index_table_virtualized_columns_state";
import { useIndexTableVirtualizedColumnHeaderCell } from "asana/web/index_table/virtual_scrolling/use_index_table_virtualized_column_header_cell";
import { AscendingMiniIcon } from "asana/web/ui/icons/ascending_mini_icon";
import { DescendingMiniIcon } from "asana/web/ui/icons/descending_mini_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { cx } from "asana/web/ui/util/class_names";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
const getIsColumnSortable = <VisibleColumnKey extends string, SortableColumnKey extends string>(sortableColumns: readonly SortableColumnKey[], columnKey: VisibleColumnKey): columnKey is VisibleColumnKey & SortableColumnKey => {
    return sortableColumns.includes(columnKey as any);
};
interface IndexTableColumnHeaderCellProps<VisibleColumnKey extends string, SortableColumnKey extends string> {
    className?: string;
    sortableColumns: readonly SortableColumnKey[];
    children: React.ReactNode;
    columnKey: VisibleColumnKey;
    currentSort: Sort<SortableColumnKey> | null;
    onSort: (newSort: Sort<SortableColumnKey & VisibleColumnKey>) => void;
    columnIndex: number;
    virtualizedColumnsState: IndexTableVirtualizedColumnsState;
}
export function IndexTableColumnHeaderCell<VisibleColumnKey extends string, SortableColumnKey extends string>({ className, sortableColumns, children, columnKey, currentSort, onSort, virtualizedColumnsState, columnIndex, }: IndexTableColumnHeaderCellProps<VisibleColumnKey, SortableColumnKey>): React.ReactElement {
    const isColumnSortable = getIsColumnSortable(sortableColumns, columnKey);
    const isColumnSorted = isColumnSortable && currentSort && currentSort.columnKey === columnKey;
    const isAscending = currentSort && currentSort.direction === SORT_DIRECTION.ASC;
    const isLastColumn = columnIndex === virtualizedColumnsState.columnCount - 1;
    const handleSort = () => {
        if (!isColumnSortable) {
            return;
        }
        if (isColumnSorted) {
            onSort({
                columnKey,
                direction: isAscending ? SORT_DIRECTION.DESC : SORT_DIRECTION.ASC,
            });
        }
        else {
            onSort({ columnKey, direction: SORT_DIRECTION.ASC });
        }
    };
    const renderSortIcon = () => {
        if (!isColumnSortable) {
            return null;
        }
        if (!isColumnSorted) {
            return null;
        }
        return isAscending ? <AscendingMiniIcon /> : <DescendingMiniIcon />;
    };
    const virtualizedCellProps = useIndexTableVirtualizedColumnHeaderCell({
        columnIndex,
        virtualizedColumnsState,
        onClick: isColumnSortable ? handleSort : Functions.noop,
        sortDirection: isColumnSorted ? (isAscending ? "ascending" : "descending") : undefined,
    });
    return (<HStack align="center" justify={isLastColumn && virtualizedColumnsState.stickyRightColumnCount > 0 ? "end" : "start"} className={cx(className, "IndexTableColumnHeaderCell", {
            "IndexTableColumnHeaderCell--sortableColumn": isColumnSortable,
            "IndexTableColumnHeaderCell--firstColumn": columnIndex === 0,
            "IndexTableColumnHeaderCell--lastColumn": isLastColumn,
            "IndexTableColumnHeaderCell--inStickyRightColumn": isLastColumn && virtualizedColumnsState.stickyRightColumnCount > 0,
        })} gap="spacing-4" {...virtualizedCellProps}>
            <InlineText color="weak" size="small" overflow="truncate">
                {children}
            </InlineText>
            {renderSortIcon()}
        </HStack>);
}
