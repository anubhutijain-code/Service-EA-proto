import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { LunaUiEventWithLocation } from "asana/web/services/logging/logging_service";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { MoreIcon } from "asana/web/ui/icons/more_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { MenuAnchor } from "asana/web/ui/menus/util/menu_anchor";
import React from "react";
export interface IndexTableActionMenuAnchorProps {
    menuItems: React.ReactNode[];
    services: UiServiceSet;
    logEvent: LunaUiEventWithLocation;
}
export const IndexTableActionMenuAnchor: React.FC<IndexTableActionMenuAnchorProps> = ({ menuItems, services, logEvent, }) => {
    const { tx } = services.localization;
    return (<MenuAnchor className="IndexTableActionMenuAnchor" renderButton={buttonProps => (<SubtleIconButton {...buttonProps} icon={<MoreIcon />} aria-label={tx("More actions")} size="medium" services={services} onClick={(event: React.MouseEvent<HTMLDivElement>) => {
                event.preventDefault();
                services.logger.buildAndLogUserActionEvent({
                    ...logEvent,
                    action: "DropdownMenuOpened",
                    subAction: "ExtraActionsMenu",
                    subLocation: "GridRow",
                });
                buttonProps.onClick(event);
            }}/>)} renderMenu={menuProps => (<Menu {...menuProps} services={services}>
                    {menuItems}
                </Menu>)} services={services}/>);
};
IndexTableActionMenuAnchor.displayName = "IndexTableActionMenuAnchor";
