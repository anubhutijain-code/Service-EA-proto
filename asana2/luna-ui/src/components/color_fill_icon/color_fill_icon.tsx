import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import cx from "asana/web/ui/util/class_names";
import type * as React from "react";
interface Props {
    className?: string;
    color: ColorHelpers.CustomizationColor;
    renderIcon: (className: string) => React.ReactElement | null;
}
export const ColorFillIcon: React.FC<Props> = (props: Props) => {
    const color = ColorHelpers.styleNameForColor(props.color);
    return props.renderIcon(cx("ColorFillIcon", `ColorFillIcon--color${color}`, props.className));
};
ColorFillIcon.displayName = "ColorFillIcon";
