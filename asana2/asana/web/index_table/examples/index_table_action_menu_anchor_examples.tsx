import { IndexTableActionMenuAnchor } from "asana/web/index_table/index_table_action_menu_anchor";
import { LunaUiEvent } from "asana/web/services/logging/logging_service";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ArchiveIcon } from "asana/web/ui/icons/archive_icon";
import { DuplicateIcon } from "asana/web/ui/icons/duplicate_icon";
import { PencilIcon } from "asana/web/ui/icons/pencil_icon";
import { ShareIcon } from "asana/web/ui/icons/share_icon";
import { TrashIcon } from "asana/web/ui/icons/trash_icon";
import { DangerMenuItem } from "asana/web/ui/menus/menu_item/danger_menu_item";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { MenuSeparator } from "asana/web/ui/menus/util/menu_separator";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "IndexTableActionMenuAnchor",
    category: "Index Table",
}, s => s.install(uiServiceSet), t => {
    const logEvent = {
        ...new LunaUiEvent(),
        location: "IndexTableActionMenuAnchorExamples",
    };
    example("Basic IndexTableActionMenuAnchor with simple items", () => {
        const menuItems = [
            <MenuItem key="edit" leftIcon={<PencilIcon />} onItemSelect={() => { }} services={t.services}>
                    <InlineText>Edit</InlineText>
                </MenuItem>,
            <MenuItem key="duplicate" leftIcon={<DuplicateIcon />} onItemSelect={() => { }} services={t.services}>
                    <InlineText>Duplicate</InlineText>
                </MenuItem>,
            <MenuItem key="share" leftIcon={<ShareIcon />} onItemSelect={() => { }} services={t.services}>
                    <InlineText>Share</InlineText>
                </MenuItem>,
        ];
        return (<IndexTableActionMenuAnchor menuItems={menuItems} services={t.services} logEvent={logEvent}/>);
    });
    example("IndexTableActionMenuAnchor with separators and danger item", () => {
        const menuItems = [
            <MenuItem key="edit" leftIcon={<PencilIcon />} onItemSelect={() => { }} services={t.services}>
                    <InlineText>Edit item</InlineText>
                </MenuItem>,
            <MenuItem key="duplicate" leftIcon={<DuplicateIcon />} onItemSelect={() => { }} services={t.services}>
                    <InlineText>Duplicate item</InlineText>
                </MenuItem>,
            <MenuSeparator key="separator1"/>,
            <MenuItem key="archive" leftIcon={<ArchiveIcon />} onItemSelect={() => { }} services={t.services}>
                    <InlineText>Archive</InlineText>
                </MenuItem>,
            <MenuSeparator key="separator2"/>,
            <DangerMenuItem key="delete" leftIcon={<TrashIcon />} onItemSelect={() => { }} services={t.services}>
                    <InlineText>Delete</InlineText>
                </DangerMenuItem>,
        ];
        return (<IndexTableActionMenuAnchor menuItems={menuItems} services={t.services} logEvent={logEvent}/>);
    });
    example("IndexTableActionMenuAnchor with single item", () => {
        const menuItems = [
            <MenuItem key="edit" leftIcon={<PencilIcon />} onItemSelect={() => { }} services={t.services}>
                    <InlineText>Edit</InlineText>
                </MenuItem>,
        ];
        return (<IndexTableActionMenuAnchor menuItems={menuItems} services={t.services} logEvent={logEvent}/>);
    });
});
