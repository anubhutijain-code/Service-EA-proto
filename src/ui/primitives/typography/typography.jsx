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
