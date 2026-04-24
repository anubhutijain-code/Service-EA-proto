import { cx } from "../../util/cx";
import styles from "./status_chip.module.scss";

/**
 * StatusChip — system-generated state label with sentiment color.
 *
 * sol-ref: asana/web/ui/chip/status_chip.tsx
 *
 * Use for state signals ("Resolved", "In progress", "Overdue", "New"). For
 * category / object labels (tags, topics, multi-select selections), use `Pill`
 * instead — that's a separate sol family (`families/pills.md`) with its own
 * interactive variants (PillButton, PillNavigationLink).
 *
 * Props:
 *   sentiment  'neutral' | 'success' | 'warning' | 'danger' | 'info'  (default: 'neutral')
 *   size       'sm' | 'md'                                            (default: 'md')
 *   as         polymorphic override                                   (default: 'span')
 */
export function StatusChip({
  sentiment = "neutral",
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
        styles.StatusChip,
        styles[`StatusChip--${sentiment}`],
        styles[`StatusChip--${size}`],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
