import { cx } from "../../util/cx";
import styles from "./badge.module.scss";

/**
 * Badge — status / category label pill.
 *
 * Props:
 *   variant  'neutral' | 'success' | 'warning' | 'danger' | 'info'  (default: 'neutral')
 *   size     'sm' | 'md'                                             (default: 'md')
 *   as       polymorphic override                                    (default: 'span')
 */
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
        styles.Badge,
        styles[`Badge--${variant}`],
        styles[`Badge--${size}`],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
