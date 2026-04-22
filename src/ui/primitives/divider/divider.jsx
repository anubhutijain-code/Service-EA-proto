import { cx } from "../../util/cx";
import styles from "./divider.module.scss";

/**
 * Divider — visual separator between content regions.
 *
 * Props:
 *   orientation  'horizontal' | 'vertical'    (default: 'horizontal')
 *   tone         'default' | 'strong'         (default: 'default')
 */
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
        styles.Divider,
        styles[`Divider--${orientation}`],
        tone !== "default" && styles[`Divider--${tone}`],
        className,
      )}
      {...props}
    />
  );
}
