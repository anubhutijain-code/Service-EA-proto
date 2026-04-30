import { IndexTableColumnHeaderCell } from "asana/web/index_table/index_table_column_header_cell";
import { SORT_DIRECTION, type Sort } from "asana/web/index_table/index_table_constants";
import { IndexTableHeaderRow } from "asana/web/index_table/index_table_header_row";
import { IndexTableVirtualizedCanvas } from "asana/web/index_table/virtual_scrolling/index_table_virtualized_canvas";
import { useIndexTableVirtualScrolling } from "asana/web/index_table/virtual_scrolling/use_index_table_virtual_scrolling";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as Immutable from "immutable";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import { useState } from "react";
examplesSuite({
    name: "IndexTableHeaderRow",
    category: "Index Table",
}, s => s.install(uiServiceSet), t => {
    example(`Basic IndexTableHeaderRow`, () => {
        const { gridState, virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 24,
            columnWidths: Immutable.List([200, 300, 150, 120]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        const [currentSort, setCurrentSort] = useState<Sort<string>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const sortableColumns = ["name", "description", "assignee", "due"] as const;
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableHeaderRow gridState={gridState} canScrollUp={false}>
                        <IndexTableColumnHeaderCell columnIndex={0} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="name" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                            Task name
                        </IndexTableColumnHeaderCell>
                        <IndexTableColumnHeaderCell columnIndex={1} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="description" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                            Description
                        </IndexTableColumnHeaderCell>
                        <IndexTableColumnHeaderCell columnIndex={2} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="assignee" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                            Assigned to
                        </IndexTableColumnHeaderCell>
                        <IndexTableColumnHeaderCell columnIndex={3} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="due" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                            Due date
                        </IndexTableColumnHeaderCell>
                    </IndexTableHeaderRow>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableHeaderRow with custom class`, () => {
        const { gridState, virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 24,
            columnWidths: Immutable.List([200, 200]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        const [currentSort, setCurrentSort] = useState<Sort<string>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const sortableColumns = ["name", "description"] as const;
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableHeaderRow className="CustomIndexTableHeaderRow" gridState={gridState} canScrollUp={false}>
                        <IndexTableColumnHeaderCell columnIndex={0} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="name" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                            Task name
                        </IndexTableColumnHeaderCell>
                        <IndexTableColumnHeaderCell columnIndex={1} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="description" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                            Description
                        </IndexTableColumnHeaderCell>
                    </IndexTableHeaderRow>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableHeaderRow with mixed sortable columns`, () => {
        const { gridState, virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 24,
            columnWidths: Immutable.List([200, 200, 150]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        const [currentSort, setCurrentSort] = useState<Sort<string>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const sortableColumns = ["name", "description"] as const;
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableHeaderRow gridState={gridState} canScrollUp={false}>
                        <IndexTableColumnHeaderCell columnIndex={0} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="name" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                            Task name (sortable)
                        </IndexTableColumnHeaderCell>
                        <IndexTableColumnHeaderCell columnIndex={1} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="description" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                            Description (sortable)
                        </IndexTableColumnHeaderCell>
                        <IndexTableColumnHeaderCell columnIndex={2} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="status" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                            Status (non-sortable)
                        </IndexTableColumnHeaderCell>
                    </IndexTableHeaderRow>
                </IndexTableVirtualizedCanvas>);
    });
});
