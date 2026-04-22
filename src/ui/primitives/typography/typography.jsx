import { cx } from "../../util/cx";
import styles from "./typography.module.scss";

/**
 * Heading — h1–h6 with semantic `level` + optional visual `size` override.
 *
 * Props:
 *   level   1–6                                              (default: 1)
 *   size    'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'        (optional — overrides level's default size)
 *   weight  'regular' | 'medium' | 'semibold'                (default: follows level)
 *   tone    'default' | 'weak' | 'disabled' | 'primary' | 'danger' | 'success'
 *   as      polymorphic override (default: h{level})
 */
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
        styles.Heading,
        size ? styles[`Heading--size-${size}`] : styles[`Heading--level-${level}`],
        weight && styles[`weight--${weight}`],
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
 * Paragraph — block body text.
 *
 * Props:
 *   size    'sm' | 'md' | 'lg'                               (default: 'md')
 *   weight  'regular' | 'medium' | 'semibold'                (default: 'regular')
 *   tone    'default' | 'weak' | 'disabled' | 'primary' | 'danger' | 'success'
 *   as      polymorphic override (default: 'p')
 */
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
        styles.Paragraph,
        styles[`Paragraph--size-${size}`],
        weight && styles[`weight--${weight}`],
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
 * InlineText — inline text span for fragments with styling.
 *
 * Props:
 *   size    'xs' | 'sm' | 'md' | 'lg'                        (default: 'md')
 *   weight, tone — as above.
 *   as      polymorphic override (default: 'span')
 */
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
        styles.InlineText,
        styles[`InlineText--size-${size}`],
        weight && styles[`weight--${weight}`],
        tone && styles[`tone--${tone}`],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
