import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import type { MiniIconSize } from "asana/web/ui/icons/mini_icon";
import { SquircleSmallMiniIcon } from "asana/web/ui/icons/squircle_small_mini_icon";
import { ColorFillIcon } from "luna-ui/src/components/color_fill_icon/color_fill_icon";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface ColorChipMiniIconProps {
    className?: string;
    color: ColorHelpers.CustomizationColor;
    size?: MiniIconSize;
    services: UiServiceSet;
}
export const ColorChipMiniIcon: React.FC<ColorChipMiniIconProps> = pureComponent(({ className, color, size, services }) => {
    return (<ColorFillIcon className={className} color={color} renderIcon={(iconClassName: string) => {
            return <SquircleSmallMiniIcon className={iconClassName} size={size}/>;
        }}/>);
});
ColorChipMiniIcon.displayName = "ColorChipMiniIcon";
