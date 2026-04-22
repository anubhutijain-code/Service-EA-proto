import { cx } from "../../util/cx";
import styles from "./stack.module.scss";

/**
 * Stack — flex layout primitive.
 *
 * Props:
 *   direction  'vertical' | 'horizontal'             (default: 'vertical')
 *   gap        '0'..'9' (space tokens)                (default: '3' = 12px)
 *   align      'start' | 'center' | 'end' | 'stretch' | 'baseline'
 *   justify    'start' | 'center' | 'end' | 'between' | 'around'
 *   wrap       boolean                                (default: false)
 *   as         polymorphic override                   (default: 'div')
 */
export function Stack({
  direction = "vertical",
  gap = "3",
  align,
  justify,
  wrap = false,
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
        styles.Stack,
        styles[`Stack--${direction}`],
        styles[`Stack--gap-${gap}`],
        align && styles[`Stack--align-${align}`],
        justify && styles[`Stack--justify-${justify}`],
        wrap && styles["Stack--wrap"],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function HStack(props) {
  return <Stack direction="horizontal" {...props} />;
}

export function VStack(props) {
  return <Stack direction="vertical" {...props} />;
}
