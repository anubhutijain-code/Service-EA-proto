import { cx } from "../../util/cx";
import styles from "./divider.module.scss";

export function Divider({
  orientation = "horizontal",
  tone = "default",
  className,
  ref,
  ...props
}) {
  return (
    <div
      ref={ref}
      role="separator"
      aria-orientation={orientation}
      className={cx(
        styles.KbDivider,
        styles[`KbDivider--${orientation}`],
        tone !== "default" && styles[`KbDivider--${tone}`],
        className,
      )}
      {...props}
    />
  );
}
