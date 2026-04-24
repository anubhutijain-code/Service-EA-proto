import { Button as AriakitButton } from "@ariakit/react";
import { cx } from "../../util/cx";
import styles from "./button.module.scss";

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
