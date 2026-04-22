import { cx } from "../../util/cx";
import styles from "./card.module.scss";

/**
 * Card — surface container.
 *
 * Props:
 *   padding      'none' | 'sm' | 'md' | 'lg'            (default: 'md' = 18/20, CLAUDE.md KPI recipe)
 *   elevation    'sm' | 'md' | 'lg'                     (default: 'sm')
 *   interactive  boolean — hover lift + cursor pointer  (default: false)
 *   as           polymorphic override                   (default: 'div')
 */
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
        styles.Card,
        styles[`Card--padding-${padding}`],
        styles[`Card--elevation-${elevation}`],
        interactive && styles["Card--interactive"],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
