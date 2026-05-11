import GoogleDriveIcon from './GoogleDriveIcon';
import { SFT, LIGA } from '../../constants/typography';

const ICON_SIZE = 12;

function ConfluenceIcon() {
  return (
    <svg viewBox="0 0 16 16" width={ICON_SIZE} height={ICON_SIZE} aria-label="Confluence" style={{ flexShrink: 0 }}>
      <path d="M1.3 11.6c-.2.3-.5.8-.7 1.1-.2.4 0 .8.4 1l2.6 1.5c.4.2.9.1 1.1-.3.2-.3.4-.7.7-1.1 1.8-2.7 3.8-2.4 5.7-.3l2.5 1.5c.4.2.9.1 1.1-.3l1.4-2.5c.2-.4.1-.9-.3-1.1l-2.6-1.5C9.6 8.1 5.2 7.3 1.3 11.6z" fill="#0065FF" opacity=".85"/>
      <path d="M14.7 4.4c.2-.3.5-.8.7-1.1.2-.4 0-.8-.4-1L12.4.8c-.4-.2-.9-.1-1.1.3-.2.3-.4.7-.7 1.1C8.8 4.9 6.8 4.6 4.9 2.5L2.4 1C2 .8 1.5.9 1.3 1.3L-.1 3.8c-.2.4-.1.9.3 1.1l2.6 1.5C6.4 7.9 10.8 8.7 14.7 4.4z" fill="#2684FF" opacity=".85"/>
    </svg>
  );
}

function SlabIcon() {
  return (
    <svg viewBox="0 0 16 16" width={ICON_SIZE} height={ICON_SIZE} aria-label="Slab" style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="14" height="14" rx="3" fill="#7C3AED" />
      <path d="M5 11.5V4.5h3.5a2 2 0 0 1 0 4H5m0 3h4a2 2 0 0 0 0-4H5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

function NotionIcon() {
  return (
    <svg viewBox="0 0 16 16" width={ICON_SIZE} height={ICON_SIZE} aria-label="Notion" style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="14" height="14" rx="3" fill="var(--text)" />
      <path d="M5 4h4.5L12 6.5V12H5V4z" fill="white" stroke="none"/>
      <path d="M9.5 4v2.5H12" stroke="var(--text)" strokeWidth="0.8" fill="none"/>
      <path d="M6.5 7.5h3M6.5 9.5h3" stroke="var(--text-disabled)" strokeWidth="0.8" strokeLinecap="round"/>
    </svg>
  );
}

function GDriveIcon() {
  return <GoogleDriveIcon size={ICON_SIZE} />;
}

const INTEGRATION_MAP = {
  confluence: { label: 'Confluence',   Icon: ConfluenceIcon },
  slab:       { label: 'Slab',         Icon: SlabIcon },
  notion:     { label: 'Notion',       Icon: NotionIcon },
  gdrive:     { label: 'Google Drive', Icon: GDriveIcon },
};

export default function SourceChip({ source }) {
  const isInternal = !source || source === 'internal';
  const integration = !isInternal ? INTEGRATION_MAP[source] : null;
  const isGDrive = !isInternal && !integration;

  const label = isInternal ? 'Internal' : integration ? integration.label : source;
  const Icon = integration ? integration.Icon : isGDrive ? GDriveIcon : null;

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      height: 24,
      padding: '0 6px',
      borderRadius: 4,
      background: 'var(--background-medium)',
      maxWidth: 100,
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      {Icon && <Icon />}
      <span style={{
        fontFamily: SFT,
        fontSize: 11,
        fontWeight: 500,
        color: 'var(--text-weak)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        ...LIGA,
      }}>
        {label}
      </span>
    </span>
  );
}
