import { IndexTableDataCell } from "asana/web/index_table/index_table_data_cell";
import { IndexTableRow } from "asana/web/index_table/index_table_row";
import { IndexTableVirtualizedCanvas } from "asana/web/index_table/virtual_scrolling/index_table_virtualized_canvas";
import { useIndexTableVirtualScrolling } from "asana/web/index_table/virtual_scrolling/use_index_table_virtual_scrolling";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { StatusChip } from "asana/web/ui/chip/status_chip";
import { CheckCircleIcon } from "asana/web/ui/icons/check_circle_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { InlineText } from "asana/web/ui/typography/inline_text";
import * as Immutable from "immutable";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "IndexTableRow",
    category: "Index Table",
}, s => s.install(uiServiceSet), t => {
    example(`Basic IndexTableRow`, () => {
        const { virtualizedColumnsState, virtualizedRowsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 24,
            columnWidths: Immutable.List([200, 300, 150]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableRow rowIndex={0} virtualizedRowsState={virtualizedRowsState}>
                        <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={0}>
                            Task name
                        </IndexTableDataCell>
                        <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={1} rowIndex={0}>
                            Task description that might be longer
                        </IndexTableDataCell>
                        <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={2} rowIndex={0}>
                            John Doe
                        </IndexTableDataCell>
                    </IndexTableRow>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableRow with onClick handler`, () => {
        const { virtualizedColumnsState, canvasState, virtualizedRowsState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 24,
            columnWidths: Immutable.List([200, 200]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableRow virtualizedRowsState={virtualizedRowsState} rowIndex={0} onClick={e => {
                alert("Row clicked!");
            }}>
                        <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={0}>
                            Clickable row
                        </IndexTableDataCell>
                        <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={1} rowIndex={0}>
                            Click anywhere on this row
                        </IndexTableDataCell>
                    </IndexTableRow>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableRow with custom class`, () => {
        const { virtualizedColumnsState, canvasState, virtualizedRowsState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 24,
            columnWidths: Immutable.List([200, 200]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableRow virtualizedRowsState={virtualizedRowsState} rowIndex={0} className="CustomIndexTableRow">
                        <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={0}>
                            Row with custom class
                        </IndexTableDataCell>
                        <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={1} rowIndex={0}>
                            Additional information
                        </IndexTableDataCell>
                    </IndexTableRow>
                </IndexTableVirtualizedCanvas>);
    });
    example(`Multiple IndexTableRows example`, () => {
        const { virtualizedColumnsState, canvasState, virtualizedRowsState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 3,
            rowHeight: 48,
            gutterWidth: 24,
            columnWidths: Immutable.List([200, 150]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <VStack gap="spacing-0">
                        <IndexTableRow rowIndex={0} virtualizedRowsState={virtualizedRowsState}>
                            <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={0}>
                                Design homepage
                            </IndexTableDataCell>
                            <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={1} rowIndex={0}>
                                <HStack gap="spacing-4" align="center">
                                    <CheckCircleIcon />
                                    <InlineText>Complete</InlineText>
                                </HStack>
                            </IndexTableDataCell>
                        </IndexTableRow>
                        <IndexTableRow rowIndex={1} virtualizedRowsState={virtualizedRowsState}>
                            <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={1}>
                                Implement navigation
                            </IndexTableDataCell>
                            <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={1} rowIndex={1}>
                                <StatusChip label="In Progress" services={t.services}/>
                            </IndexTableDataCell>
                        </IndexTableRow>
                        <IndexTableRow rowIndex={2} virtualizedRowsState={virtualizedRowsState}>
                            <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={2}>
                                Write tests
                            </IndexTableDataCell>
                            <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={1} rowIndex={2}>
                                <StatusChip label="Not Started" services={t.services}/>
                            </IndexTableDataCell>
                        </IndexTableRow>
                    </VStack>
                </IndexTableVirtualizedCanvas>);
    });
});
