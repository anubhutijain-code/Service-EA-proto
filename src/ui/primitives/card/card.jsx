import { cx } from "../../util/cx";
import styles from "./card.module.scss";

export function Card({
  padding = "md",
  elevation = "sm",
  interactive = false,
  as: Tag = "div",
  className,
  children,
  ref,
  ...props
}) {
  return (
    <Tag
      ref={ref}
      className={cx(
        styles.KbCard,
        styles[`KbCard--padding-${padding}`],
        styles[`KbCard--elevation-${elevation}`],
        interactive && styles["KbCard--interactive"],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
