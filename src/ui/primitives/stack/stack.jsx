import { cx } from "../../util/cx";
import styles from "./stack.module.scss";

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
        styles.KbStack,
        styles[`KbStack--${direction}`],
        styles[`KbStack--gap-${gap}`],
        align && styles[`KbStack--align-${align}`],
        justify && styles[`KbStack--justify-${justify}`],
        wrap && styles["KbStack--wrap"],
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
