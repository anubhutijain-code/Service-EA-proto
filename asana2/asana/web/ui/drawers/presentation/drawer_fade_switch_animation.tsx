import { stepOpacityBackwardDuration, stepOpacityForwardDuration, } from "asana/web/ui/drawers/constants/drawer_constants";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
import { CSSTransition } from "react-transition-group";
export type DrawerFadeSwitchAnimationChild = React.ReactElement<{
    className?: string;
}>;
interface DrawerFadeSwitchAnimationProps {
    isVisible: boolean;
    onEntered?: () => void;
    onExited: () => void;
    children: DrawerFadeSwitchAnimationChild;
}
export const DrawerFadeSwitchAnimation: React.FC<DrawerFadeSwitchAnimationProps> = pureComponent(({ isVisible, onEntered, onExited, children }) => {
    return (<CSSTransition in={isVisible} timeout={{ enter: stepOpacityForwardDuration, exit: stepOpacityBackwardDuration }} mountOnEnter unmountOnExit onExited={onExited} onEntered={onEntered} classNames={{
            enter: "DrawerFadeSwitchAnimation--enter",
            enterActive: "DrawerFadeSwitchAnimation--enterActive",
            exit: "DrawerFadeSwitchAnimation--exit",
            exitActive: "DrawerFadeSwitchAnimation--exitActive",
        }}>
                {React.cloneElement(children, {
            className: cx(children.props.className, "DrawerFadeSwitchAnimation"),
        })}
            </CSSTransition>);
});
DrawerFadeSwitchAnimation.displayName = "DrawerFadeSwitchAnimation";
