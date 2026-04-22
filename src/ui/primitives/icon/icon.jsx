/**
 * Icon — thin wrapper over Lucide icons that applies token-driven size + tone.
 *
 * Props:
 *   icon   Lucide icon component (e.g. `import { Settings } from "lucide-react"`)
 *   size   'sm' | 'md' | 'lg' | 'xl'                   (default: 'md')
 *   tone   'default' | 'weak' | 'hover' | 'primary' | 'danger' | 'success' | 'inherit'
 *   stroke number override for stroke width            (default: 1.75)
 *
 * Accessibility:
 *   - Decorative by default (aria-hidden="true")
 *   - Provide aria-label to make it meaningful to screen readers
 */

const SIZES = { sm: 14, md: 18, lg: 22, xl: 28 };

const TONES = {
  default: "var(--color-icon)",
  weak:    "var(--color-text-weak)",
  hover:   "var(--color-icon-hover)",
  primary: "var(--color-primary-text-weak)",
  danger:  "var(--color-danger-text)",
  success: "var(--color-success-text)",
  inherit: "currentColor",
};

export function Icon({
  icon: IconCmp,
  size = "md",
  tone = "default",
  stroke = 1.75,
  "aria-label": ariaLabel,
  ...props
}) {
  if (!IconCmp) return null;
  return (
    <IconCmp
      size={SIZES[size] ?? SIZES.md}
      color={TONES[tone] ?? TONES.default}
      strokeWidth={stroke}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      focusable="false"
      {...props}
    />
  );
}
