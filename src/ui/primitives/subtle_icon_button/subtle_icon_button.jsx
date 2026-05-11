import { Button as AriakitButton } from "@ariakit/react";
import { cx } from "../../util/cx";
import styles from "./subtle_icon_button.module.scss";

/**
 * SubtleIconButton — icon-only subtle button.
 *
 * sol-ref: asana/web/ui/buttons/icon_buttons/subtle_icon_button.tsx
 *
 * The standard icon button used in toolbars and overflow menus. Transparent
 * background by default; tinted on hover and when `isActive` / `isPressed`.
 *
 * Props:
 *   size        'small' | 'medium' | 'large'   (default: 'medium')
 *   isActive    boolean — toggle on (e.g. side-rail pane open)
 *   isPressed   boolean — formatting toggle (e.g. Bold pressed)
 *   isDisabled  boolean
 *   ref         forwarded to the underlying button
 *   ...rest     forwarded to Ariakit Button
 */
export function SubtleIconButton({
  size = "medium",
  isActive = false,
  isPressed = false,
  isDisabled = false,
  className,
  children,
  ref,
  ...props
}) {
  return (
    <AriakitButton
      ref={ref}
      disabled={isDisabled}
      aria-pressed={isPressed || undefined}
      className={cx(
        styles.SubtleIconButton,
        styles[`SubtleIconButton--${size}`],
        isActive && styles["SubtleIconButton--isActive"],
        isPressed && styles["SubtleIconButton--isPressed"],
        isDisabled && styles["SubtleIconButton--isDisabled"],
        className,
      )}
      {...props}
    >
      {children}
    </AriakitButton>
  );
}

export default SubtleIconButton;
