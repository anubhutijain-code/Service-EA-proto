import { IndexTableDataCell } from "asana/web/index_table/index_table_data_cell";
import { IndexTableVirtualizedCanvas } from "asana/web/index_table/virtual_scrolling/index_table_virtualized_canvas";
import { useIndexTableVirtualScrolling } from "asana/web/index_table/virtual_scrolling/use_index_table_virtual_scrolling";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { StatusChip } from "asana/web/ui/chip/status_chip";
import { CheckCircleIcon } from "asana/web/ui/icons/check_circle_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { InlineText } from "asana/web/ui/typography/inline_text";
import * as Immutable from "immutable";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "IndexTableDataCell",
    category: "Index Table",
}, s => s.install(uiServiceSet), t => {
    example(`Basic IndexTableDataCell`, () => {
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
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={0}>
                        Simple text content
                    </IndexTableDataCell>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableDataCell with custom width`, () => {
        const { virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 0,
            columnWidths: Immutable.List([150, 300]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={0}>
                        Narrow cell (150px)
                    </IndexTableDataCell>
                    <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={1} rowIndex={0}>
                        Wide cell (300px)
                    </IndexTableDataCell>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableDataCell with rich content`, () => {
        const { virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 0,
            columnWidths: Immutable.List([200, 250]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={0}>
                        <HStack gap="spacing-4" align="center">
                            <CheckCircleIcon />
                            <InlineText>Content with icon</InlineText>
                        </HStack>
                    </IndexTableDataCell>
                    <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={1} rowIndex={0}>
                        <HStack gap="spacing-4" align="center">
                            <InlineText>Content with tag</InlineText>
                            <StatusChip label="Complete" services={t.services} sentiment="success"/>
                        </HStack>
                    </IndexTableDataCell>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableDataCell with long text content`, () => {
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
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={0}>
                        This is a very long text content that should get truncated because it
                        exceeds the width of the cell container
                    </IndexTableDataCell>
                </IndexTableVirtualizedCanvas>);
    });
});
