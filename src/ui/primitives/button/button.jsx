import { Button as AriakitButton } from "@ariakit/react";
import { cx } from "../../util/cx";
import styles from "./button.module.scss";

/**
 * Button — canonical primitive template.
 *
 * Props:
 *   variant    'primary' | 'secondary' | 'subtle' | 'ghost'   (default: 'secondary')
 *   size       'sm' | 'md' | 'lg' | 'icon'                    (default: 'md')
 *   sentiment  'neutral' | 'danger'                           (default: 'neutral')
 *   isLoading  boolean — sets aria-busy, reduces opacity
 *   isActive   boolean — sets aria-pressed, applies active style
 *   ref        forwarded to the underlying button
 *   render     Ariakit polymorphic render prop (e.g. <a href="..." />)
 *   ...rest    forwarded to Ariakit Button
 */
export function Button({
  variant = "secondary",
  size = "md",
  sentiment = "neutral",
  isLoading = false,
  isActive = false,
  className,
  children,
  ref,
  ...props
}) {
  return (
    <AriakitButton
      ref={ref}
      aria-busy={isLoading || undefined}
      aria-pressed={isActive || undefined}
      className={cx(
        styles.Button,
        styles[`Button--${variant}`],
        styles[`Button--${size}`],
        sentiment !== "neutral" && styles[`Button--${sentiment}`],
        isActive && styles["is-active"],
        className,
      )}
      {...props}
    >
      {children}
    </AriakitButton>
  );
}
