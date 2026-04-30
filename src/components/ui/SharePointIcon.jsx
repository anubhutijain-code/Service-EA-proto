// SharePoint brand icon — matches Figma component library (node 304:9817)
export default function SharePointIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
      {/* Back layer */}
      <rect x="1.5" y="9.5" width="12" height="12" rx="2.5" fill="#1A9BA1"/>
      {/* Front layer */}
      <rect x="9.5" y="2.5" width="13" height="13" rx="2.5" fill="#038387"/>
      {/* S letterform */}
      <path
        d="M19.1 7.7c0-.94-.77-1.7-1.7-1.7h-1.8c-.94 0-1.7.76-1.7 1.7 0 .6.32 1.14.8 1.43l2.14 1.25c.72.42 1.16 1.19 1.16 2.02 0 1.33-1.08 2.4-2.4 2.4h-1.2c-.94 0-1.7-.76-1.7-1.7"
        stroke="white"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
