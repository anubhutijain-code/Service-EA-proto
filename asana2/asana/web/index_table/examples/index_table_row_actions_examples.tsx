import { IndexTableDataCell } from "asana/web/index_table/index_table_data_cell";
import { IndexTableRow } from "asana/web/index_table/index_table_row";
import { IndexTableRowActions } from "asana/web/index_table/index_table_row_actions";
import { IndexTableVirtualizedCanvas } from "asana/web/index_table/virtual_scrolling/index_table_virtualized_canvas";
import { useIndexTableVirtualScrolling } from "asana/web/index_table/virtual_scrolling/use_index_table_virtual_scrolling";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { MoreIcon } from "asana/web/ui/icons/more_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { MenuAnchor, type MenuAnchorButtonProps, type MenuAnchorMenuProps, } from "asana/web/ui/menus/util/menu_anchor";
import { InlineText } from "asana/web/ui/typography/inline_text";
import * as Immutable from "immutable";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "IndexTableRowActions",
    category: "Index Table",
}, s => s.install(uiServiceSet), t => {
    example(`Basic IndexTableRowActions inside IndexTableRow`, () => {
        const { virtualizedRowsState, virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 24,
            columnWidths: Immutable.List([200]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableRow rowIndex={0} virtualizedRowsState={virtualizedRowsState}>
                        <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={0}>
                            <IndexTableRowActions>
                                <InlineText>Action 1</InlineText>
                                <InlineText>Action 2</InlineText>
                            </IndexTableRowActions>
                        </IndexTableDataCell>
                    </IndexTableRow>
                </IndexTableVirtualizedCanvas>);
    });
    example(`IndexTableRowActions with Menu`, () => {
        const { virtualizedRowsState, virtualizedColumnsState, canvasState } = useIndexTableVirtualScrolling({
            firstRowOffset: 0,
            rowCount: 1,
            rowHeight: 48,
            gutterWidth: 24,
            columnWidths: Immutable.List([200]),
            stickyLeftColumnCount: 0,
            stickyRightColumnCount: 0,
            services: t.services,
        });
        return (<IndexTableVirtualizedCanvas canvasState={canvasState}>
                    <IndexTableRow rowIndex={0} virtualizedRowsState={virtualizedRowsState}>
                        <IndexTableDataCell virtualizedColumnsState={virtualizedColumnsState} columnIndex={0} rowIndex={0}>
                            <IndexTableRowActions>
                                <MenuAnchor renderButton={(buttonProps: MenuAnchorButtonProps) => (<SubtleIconButton {...buttonProps} icon={<MoreIcon />} size="medium" services={t.services} aria-label={t.services.localization.tx("More actions")}/>)} renderMenu={(menuProps: MenuAnchorMenuProps) => (<Menu {...menuProps} services={t.services}>
                                            <MenuItem onItemSelect={() => { }} services={t.services} parentFileName="index_table_row_actions_examples.tsx">
                                                <InlineText>First action</InlineText>
                                            </MenuItem>
                                            <MenuItem onItemSelect={() => { }} services={t.services} parentFileName="index_table_row_actions_examples.tsx">
                                                <InlineText>Second action</InlineText>
                                            </MenuItem>
                                        </Menu>)} services={t.services}/>
                            </IndexTableRowActions>
                        </IndexTableDataCell>
                    </IndexTableRow>
                </IndexTableVirtualizedCanvas>);
    });
});
