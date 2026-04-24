import { cx } from "../../util/cx";
import styles from "./badge.module.scss";

export function Badge({
  variant = "neutral",
  size = "md",
  as: Tag = "span",
  className,
  children,
  ref,
  ...props
}) {
  return (
    <Tag
      ref={ref}
      className={cx(
        styles.KbBadge,
        styles[`KbBadge--${variant}`],
        styles[`KbBadge--${size}`],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
