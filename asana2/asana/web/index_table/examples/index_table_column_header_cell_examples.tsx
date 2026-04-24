import { IndexTableColumnHeaderCell } from "asana/web/index_table/index_table_column_header_cell";
import { SORT_DIRECTION, type Sort } from "asana/web/index_table/index_table_constants";
import { IndexTableVirtualizedCanvas } from "asana/web/index_table/virtual_scrolling/index_table_virtualized_canvas";
import { useIndexTableVirtualScrolling } from "asana/web/index_table/virtual_scrolling/use_index_table_virtual_scrolling";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { HStack } from "asana/web/ui/stack/h_stack";
import { InfoToggleTip } from "asana/web/ui/tooltip/toggle_tip/info_toggle_tip";
import * as Immutable from "immutable";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import { useState } from "react";
examplesSuite({
    name: "IndexTableColumnHeaderCell",
    category: "Index Table",
}, s => s.install(uiServiceSet), t => {
    example(`Basic IndexTableColumnHeaderCell`, () => {
        const { virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 0,
            columnWidths: Immutable.List([200]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        const [currentSort, setCurrentSort] = useState<Sort<string>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const sortableColumns = ["name", "createdBy", "status"] as const;
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableColumnHeaderCell columnIndex={0} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="name" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                        Name
                    </IndexTableColumnHeaderCell>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableColumnHeaderCell with custom width`, () => {
        const { virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 0,
            columnWidths: Immutable.List([150, 250]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        const [currentSort, setCurrentSort] = useState<Sort<string>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const sortableColumns = ["name", "createdBy", "status"] as const;
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <HStack>
                        <IndexTableColumnHeaderCell columnIndex={0} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="name" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                            Name
                        </IndexTableColumnHeaderCell>
                        <IndexTableColumnHeaderCell columnIndex={1} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="createdBy" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                            Created By
                        </IndexTableColumnHeaderCell>
                    </HStack>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableColumnHeaderCell sorted`, () => {
        const { virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 0,
            columnWidths: Immutable.List([200]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        const [currentSort, setCurrentSort] = useState<Sort<string>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const sortableColumns = ["name", "createdBy", "status"] as const;
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableColumnHeaderCell columnIndex={0} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="name" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                        Name (Sorted)
                    </IndexTableColumnHeaderCell>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableColumnHeaderCell non-sortable`, () => {
        const { virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 0,
            columnWidths: Immutable.List([200]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        const [currentSort, setCurrentSort] = useState<Sort<string>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const sortableColumns = ["name"] as const;
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableColumnHeaderCell columnIndex={0} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="status" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                        Status (Non-sortable)
                    </IndexTableColumnHeaderCell>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableColumnHeaderCell with tooltip`, () => {
        const { virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 0,
            columnWidths: Immutable.List([200]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        const [currentSort, setCurrentSort] = useState<Sort<string>>({
            columnKey: "name",
            direction: SORT_DIRECTION.ASC,
        });
        const sortableColumns = ["name"] as const;
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableColumnHeaderCell columnIndex={0} virtualizedColumnsState={virtualizedColumnsState} sortableColumns={sortableColumns} columnKey="status" currentSort={currentSort} onSort={newSort => setCurrentSort(newSort)}>
                        <HStack align="center" gap="spacing-4">
                            Status
                            <InfoToggleTip services={t.services} tooltipText="Additional information about this column"/>
                        </HStack>
                    </IndexTableColumnHeaderCell>
                </IndexTableVirtualizedCanvas>);
    });
});
