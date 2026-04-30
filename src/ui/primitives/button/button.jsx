import { Button as AriakitButton } from "@ariakit/react";
import { cx } from "../../util/cx";
import styles from "./button.module.scss";

/**
 * Button — canonical primitive template.
 *
 * sol-ref: asana/web/ui/buttons/*
 *
 * Sol models each visual treatment as a separate component (PrimaryButton,
 * SecondaryButton, SubtleButton, PrimaryDangerButton, etc. — 28 in total).
 * This primitive compresses that model into prop-based variants for prototype
 * velocity. When porting to sol, the mapping is:
 *
 *   variant='primary'   sentiment='neutral'  →  PrimaryButton
 *   variant='primary'   sentiment='danger'   →  PrimaryDangerButton
 *   variant='secondary' sentiment='neutral'  →  SecondaryButton
 *   variant='secondary' sentiment='danger'   →  SecondaryDangerButton
 *   variant='subtle'    sentiment='neutral'  →  SubtleButton
 *   variant='subtle'    sentiment='danger'   →  (SubtleButton + danger tone via tokens)
 *   variant='ghost'                          →  (no direct sol analog — closest is SubtleButton.
 *                                                Sol reserves link-like buttons for its *LinkButton
 *                                                family, which are for navigation, not style.)
 *   size='icon'                              →  SubtleIconButton / ShroudedIconButton
 *   isLoading=true                           →  LoadingPlaceholderButton (separate component in sol)
 *   isActive=true                            →  aria-pressed on ToggleButton variants
 *
 * Not represented here (build separate primitives when needed): Inverse* (dark-bg
 * variants), Upsell*, *LinkButton, ButtonGroup, ButtonRadioGroup, ButtonCheckbox.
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
        styles.KbButton,
        styles[`KbButton--${variant}`],
        styles[`KbButton--${size}`],
        sentiment !== "neutral" && styles[`KbButton--${sentiment}`],
        isActive && styles["KbIsActive"],
        className,
      )}
      {...props}
    >
      {children}
    </AriakitButton>
  );
}
