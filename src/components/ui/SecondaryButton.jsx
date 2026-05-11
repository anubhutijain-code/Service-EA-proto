// SecondaryButton — replicates Sol's SecondaryButton in this prototype.
// Mirrors asana/web/ui/buttons/secondary_button: medium-prominence button with
// neutral background and a border. Supports left/right icons and 4 sizes.
//
// Props:
//   size        'small' | 'medium' | 'large' | 'xlarge'   (default 'large')
//   icon        ReactNode — rendered before the label
//   rightIcon   ReactNode — rendered after the label
//   isDisabled  boolean
//   isActive    boolean — forces the active visual state
//   isFullWidth boolean
//   className   extra class names appended to the root
//   children    label content
//   ...rest     forwarded to the underlying <button>

import './_secondary_button.scss';

function cx(...parts) {
  return parts.filter(Boolean).join(' ');
}

export default function SecondaryButton({
  size = 'large',
  icon,
  rightIcon,
  isDisabled = false,
  isActive = false,
  isFullWidth = false,
  className,
  children,
  type = 'button',
  ...rest
}) {
  const hasLabel = children !== undefined && children !== null && children !== '';

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      className={cx(
        'SecondaryButton',
        `SecondaryButton--${size}`,
        isDisabled && 'SecondaryButton--isDisabled',
        isActive && 'SecondaryButton--isActive',
        isFullWidth && 'SecondaryButton--fullWidth',
        !hasLabel && 'SecondaryButton--withNoLabel',
        className,
      )}
      {...rest}
    >
      {icon && <span className="SecondaryButton-leftIcon">{icon}</span>}
      {hasLabel && <span className="SecondaryButton-label">{children}</span>}
      {rightIcon && <span className="SecondaryButton-rightIcon">{rightIcon}</span>}
    </button>
  );
}
