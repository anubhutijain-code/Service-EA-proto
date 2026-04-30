import { cx } from "../../util/cx";
import styles from "./typography.module.scss";

export function Heading({
  level = 1,
  size,
  weight,
  tone,
  as,
  className,
  children,
  ref,
  ...props
}) {
  const Tag = as || `h${level}`;
  return (
    <Tag
      ref={ref}
      className={cx(
        styles.KbHeading,
        size ? styles[`KbHeading--size-${size}`] : styles[`KbHeading--level-${level}`],
        weight && styles[`KbWeight--${weight}`],
        tone && styles[`KbTone--${tone}`],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function Paragraph({
  size = "md",
  weight,
  tone,
  as: Tag = "p",
  className,
  children,
  ref,
  ...props
}) {
  return (
    <Tag
      ref={ref}
      className={cx(
        styles.KbParagraph,
        styles[`KbParagraph--size-${size}`],
        weight && styles[`KbWeight--${weight}`],
        tone && styles[`KbTone--${tone}`],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function InlineText({
  size = "md",
  weight,
  tone,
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
        styles.KbInlineText,
        styles[`KbInlineText--size-${size}`],
        weight && styles[`KbWeight--${weight}`],
        tone && styles[`KbTone--${tone}`],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * BlockText — block-level text with multi-line truncation support.
 *
 * sol-ref: asana/web/ui/typography/block_text
 *
 * Use when you need ellipsized multi-line text (e.g. clamped descriptions in
 * cards and list rows). For a single-line span, use `InlineText` with your
 * own overflow handling.
 *
 * Props:
 *   size      'sm' | 'md' | 'lg'                      (default: 'md')
 *   weight, tone — as above.
 *   maxLines  number — clamps to N lines with ellipsis (optional)
 *   as        polymorphic override                    (default: 'div')
 */
export function BlockText({
  size = "md",
  weight,
  tone,
  maxLines,
  as: Tag = "div",
  className,
  style,
  children,
  ref,
  ...props
}) {
  const clampStyle = maxLines
    ? {
        display: "-webkit-box",
        WebkitLineClamp: maxLines,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
        ...style,
      }
    : style;
  return (
    <Tag
      ref={ref}
      className={cx(
        styles.BlockText,
        styles[`BlockText--size-${size}`],
        weight && styles[`weight--${weight}`],
        tone && styles[`tone--${tone}`],
        className,
      )}
      style={clampStyle}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * StrongText — important / bold inline text. Renders <strong> by default.
 *
 * sol-ref: asana/web/ui/typography/strong_text
 */
export function StrongText({
  as: Tag = "strong",
  tone,
  className,
  children,
  ref,
  ...props
}) {
  return (
    <Tag
      ref={ref}
      className={cx(
        styles.StrongText,
        tone && styles[`tone--${tone}`],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * MarkText — highlighted inline text. Renders <mark> by default.
 *
 * sol-ref: asana/web/ui/typography/mark_text
 */
export function MarkText({
  as: Tag = "mark",
  className,
  children,
  ref,
  ...props
}) {
  return (
    <Tag
      ref={ref}
      className={cx(styles.MarkText, className)}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * Strikethrough — struck-through inline text. Renders <s> by default.
 *
 * sol-ref: asana/web/ui/typography/strikethrough
 */
export function Strikethrough({
  as: Tag = "s",
  tone,
  className,
  children,
  ref,
  ...props
}) {
  return (
    <Tag
      ref={ref}
      className={cx(
        styles.Strikethrough,
        tone && styles[`tone--${tone}`],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
