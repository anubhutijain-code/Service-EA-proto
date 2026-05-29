// Shared ticket table cells — used by TicketsDashboard and HRTicketsDashboard
import { SFT, SFM, LIGA } from '../../constants/typography';
import Avatar from './Avatar';
import priorityCriticalIcon from '../../../assets/icons/Priority-Critical.svg';
import priorityMediumIcon from '../../../assets/icons/Priority-Medium.svg';
import priorityLowIcon from '../../../assets/icons/Priority-Low.svg';

const PRIORITY_ICONS = {
  Critical: priorityCriticalIcon,
  High:     priorityCriticalIcon,
  Medium:   priorityMediumIcon,
  Low:      priorityLowIcon,
};

const STATUS_COLORS = {
  'In Progress':   ColorHelpers.colorStyles.Blue,
  'Investigating': ColorHelpers.colorStyles.Blue,
  'On hold':       ColorHelpers.colorStyles.YellowOrange,
  'Not started':   ColorHelpers.colorStyles.None,
  'Resolved':      ColorHelpers.colorStyles.Green,
  'Closed':        ColorHelpers.colorStyles.None,
  'Routed':        ColorHelpers.colorStyles.None,
};

const ISSUE_TYPE_COLORS = {
  Leave:       ColorHelpers.colorStyles.Purple,
  Payroll:     ColorHelpers.colorStyles.Yellow,
  Benefits:    ColorHelpers.colorStyles.Green,
  Onboarding:  ColorHelpers.colorStyles.Blue,
  Performance: ColorHelpers.colorStyles.Red,
  Policy:      ColorHelpers.colorStyles.None,
  Offboarding: ColorHelpers.colorStyles.Orange,
};

// ─── Cell typography constants ────────────────────────────────────────────────
export const typoTicketNo = { fontFamily: SFM, fontSize: '12px', fontWeight: 500, lineHeight: '22px', color: 'var(--text-disabled)', ...LIGA };
export const typoName     = { fontFamily: SFT, fontSize: '14px', fontWeight: 400, lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--text)', ...LIGA };
export const typoPriority = { fontFamily: SFT, fontSize: '12px', fontWeight: 400, lineHeight: '18px', color: 'var(--text-weak)', ...LIGA };
export const typoStatus   = { fontFamily: SFT, fontSize: '12px', fontWeight: 400, lineHeight: '18px', color: 'var(--text)', ...LIGA };
export const typoUpdated  = { fontFamily: SFT, fontSize: '12px', fontWeight: 400, lineHeight: '18px', color: 'var(--text-weak)', ...LIGA };
export const typoPerson   = { fontFamily: SFT, fontSize: '14px', fontWeight: 400, lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--text)', ...LIGA };

// ─── Status icon ──────────────────────────────────────────────────────────────

const STATUS_ICON_COLOR = {
  'Not started': 'var(--icon)',
  'Open':        'var(--icon)',
  'Routed':      'var(--icon)',
  'Closed':      'var(--icon)',
  'In Progress': 'var(--selected-text)',
  'Investigating': 'var(--selected-text)',
  'On hold':     'var(--warning-text)',
  'Resolved':    'var(--success-text)',
};

export function StatusIcon({ status }) {
  const color = STATUS_ICON_COLOR[status] ?? 'var(--icon)';
  const s = { color };

  if (status === 'In Progress' || status === 'Investigating') return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" style={s} aria-hidden="true">
      <path d="M6 0C2.6915 0 0 2.6915 0 6C0 9.3085 2.6915 12 6 12C9.3085 12 12 9.3085 12 6C12 2.6915 9.3085 0 6 0ZM6 11C3.243 11 1 8.757 1 6C1 3.243 3.243 1 6 1C8.757 1 11 3.243 11 6C11 8.757 8.757 11 6 11ZM9.5 6C9.5 7.933 7.933 9.5 6 9.5V2.5C7.933 2.5 9.5 4.067 9.5 6Z" fill="currentColor"/>
    </svg>
  );
  if (status === 'On hold') return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" style={s} aria-hidden="true">
      <circle cx="6" cy="6" r="5.5" stroke="currentColor"/>
      <rect x="4" y="3" width="1" height="6" rx="0.5" fill="currentColor"/>
      <rect x="7" y="3" width="1" height="6" rx="0.5" fill="currentColor"/>
    </svg>
  );
  if (status === 'Resolved') return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" style={s} aria-hidden="true">
      <path d="M11.5 6C11.5 9.05 9.05 11.5 6 11.5C2.95 11.5 0.5 9.05 0.5 6C0.5 2.95 2.95 0.5 6 0.5C9.05 0.5 11.5 2.95 11.5 6Z" fill="currentColor" stroke="currentColor"/>
      <path d="M5.3 8.4498C5.1 8.6498 4.8 8.6498 4.6 8.4498L2.9 6.7498C2.7 6.5498 2.7 6.24981 2.9 6.04981C3.1 5.84981 3.4 5.84981 3.6 6.04981L4.95 7.39981L8.15 4.1998C8.35 3.9998 8.65 3.9998 8.85 4.1998C9.05 4.3998 9.05 4.6998 8.85 4.8998L5.3 8.4498Z" fill="white"/>
    </svg>
  );
  // Open / Not started / Routed / Closed
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" style={s} aria-hidden="true">
      <path d="M9.822 9.9865C9.9945 10.202 9.959 10.517 9.7435 10.6895C9.0425 11.25 8.211 11.6515 7.3395 11.85C7.302 11.8585 7.265 11.8625 7.228 11.8625C7 11.8625 6.794 11.7055 6.741 11.4735C6.6795 11.2045 6.848 10.9365 7.1175 10.875C7.843 10.7095 8.5355 10.375 9.1195 9.908C9.3355 9.7365 9.6495 9.7705 9.8225 9.9865H9.822ZM10.498 3.8135C10.5845 3.991 10.7625 4.0945 10.948 4.0945C11.021 4.0945 11.096 4.0785 11.1665 4.044C11.415 3.923 11.518 3.624 11.397 3.3755C11.006 2.5725 10.428 1.853 9.7255 1.296C9.509 1.1255 9.195 1.161 9.023 1.377C8.8515 1.5935 8.8875 1.908 9.104 2.0795C9.69 2.544 10.1715 3.1435 10.498 3.8135ZM11.5 5.489C11.224 5.489 11 5.724 11 6C11 6.76 10.834 7.4895 10.5065 8.168C10.3865 8.417 10.491 8.7155 10.7395 8.8355C10.8095 8.869 10.8835 8.885 10.9565 8.885C11.1425 8.885 11.321 8.781 11.407 8.6025C11.8 7.787 11.9995 6.9115 11.9995 5.9995V5.977C11.9995 5.701 11.7755 5.488 11.4995 5.488L11.5 5.489ZM4.892 10.8765C4.1655 10.7125 3.473 10.3795 2.888 9.9135C2.6725 9.7425 2.358 9.777 2.1855 9.993C2.0135 10.209 2.049 10.5235 2.265 10.6955C2.967 11.2545 3.799 11.6545 4.671 11.8515C4.708 11.86 4.745 11.8635 4.782 11.8635C5.0105 11.8635 5.217 11.706 5.2695 11.474C5.3305 11.2045 5.1615 10.9375 4.892 10.8765ZM7.695 0.742C7.7555 0.4725 7.5855 0.2055 7.316 0.145C6.887 0.049 6.444 0 6 0H5.9965C5.542 0 5.0885 0.0515 4.648 0.153C4.379 0.215 4.211 0.4835 4.273 0.7525C4.3265 0.9835 4.5325 1.14 4.76 1.14C4.797 1.14 4.835 1.136 4.873 1.1275C5.24 1.043 5.618 1 5.997 1C6.367 0.9945 6.739 1.0405 7.098 1.121C7.3675 1.1805 7.635 1.012 7.695 0.742ZM0.822 4.0755C0.892 4.109 0.9655 4.1245 1.038 4.1245C1.2245 4.1245 1.403 4.02 1.489 3.841C1.811 3.169 2.2895 2.5665 2.873 2.0985C3.0885 1.9255 3.123 1.611 2.95 1.3955C2.777 1.18 2.462 1.1455 2.247 1.3185C1.548 1.8795 0.974 2.602 0.5875 3.408C0.468001 3.657 0.5735 3.9555 0.822 4.075V4.0755ZM1 6.01C0.9995 5.7345 0.7755 5.511 0.5 5.511H0.499001C0.223001 5.5115 -0.000499162 5.736 8.37291e-07 6.012C0.00200084 6.9235 0.203501 7.7985 0.598 8.613C0.6845 8.791 0.8625 8.895 1.048 8.895C1.121 8.895 1.1955 8.879 1.266 8.845C1.5145 8.7245 1.6185 8.4255 1.498 8.177C1.1695 7.499 1.002 6.77 1 6.0095V6.01Z" fill="currentColor"/>
    </svg>
  );
}

// ─── SLA clock icon ───────────────────────────────────────────────────────────

const SLA_RING    = "M20 14.0001C20 17.3129 17.3137 19.9984 14 19.9984C10.6863 19.9984 8 17.3129 8 14.0001C8 10.6873 10.6863 8.00171 14 8.00171C17.3137 8.00171 20 10.6873 20 14.0001ZM9.14 14.0001C9.14 16.6834 11.3159 18.8587 14 18.8587C16.6841 18.8587 18.86 16.6834 18.86 14.0001C18.86 11.3167 16.6841 9.1414 14 9.1414C11.3159 9.1414 9.14 11.3167 9.14 14.0001Z";
const SLA_ARC_LEFT   = "M8.83576 12.322C8.53637 12.2248 8.21195 12.3883 8.14351 12.6956C7.97981 13.4305 7.95554 14.1915 8.07387 14.9386C8.22199 15.8738 8.58935 16.7607 9.1459 17.5267C9.70245 18.2927 10.4324 18.9162 11.2761 19.346C11.95 19.6894 12.6812 19.9015 13.4308 19.9729C13.7442 20.0028 14 19.7448 14 19.43C14 19.1152 13.7439 18.8634 13.4313 18.8266C12.8618 18.7595 12.3072 18.592 11.7936 18.3303C11.1102 17.9821 10.519 17.4771 10.0682 16.8566C9.61737 16.2362 9.31981 15.5178 9.19984 14.7603C9.10967 14.191 9.12172 13.6117 9.23388 13.0494C9.29546 12.7406 9.13516 12.4193 8.83576 12.322Z";
const SLA_ARC_BOTTOM = "M12.322 19.1674C12.2248 19.4668 12.3883 19.7912 12.6956 19.8597C13.4305 20.0234 14.1915 20.0476 14.9386 19.9293C15.8738 19.7812 16.7607 19.4138 17.5267 18.8573C18.2927 18.3007 18.9162 17.5708 19.346 16.7271C19.6894 16.0532 19.9015 15.3219 19.9729 14.5723C20.0028 14.2589 19.7448 14.0032 19.43 14.0032C19.1152 14.0032 18.8634 14.2592 18.8266 14.5719C18.7595 15.1413 18.592 15.696 18.3303 16.2096C17.9821 16.8929 17.4771 17.4842 16.8566 17.935C16.2362 18.3858 15.5178 18.6834 14.7603 18.8033C14.191 18.8935 13.6117 18.8815 13.0494 18.7693C12.7406 18.7077 12.4193 18.868 12.322 19.1674Z";
const SLA_ARC_RIGHT  = "M19.1642 15.6811C19.4636 15.7784 19.788 15.6149 19.8565 15.3076C20.0202 14.5726 20.0445 13.8116 19.9261 13.0646C19.778 12.1294 19.4107 11.2425 18.8541 10.4765C18.2976 9.71043 17.5676 9.087 16.7239 8.65713C16.05 8.31374 15.3188 8.10166 14.5692 8.03023C14.2558 8.00037 14 8.25837 14 8.57317C14 8.88798 14.2561 9.13972 14.5687 9.17656C15.1382 9.24366 15.6928 9.4112 16.2064 9.67288C16.8898 10.0211 17.481 10.5261 17.9318 11.1465C18.3826 11.767 18.6802 12.4854 18.8002 13.2429C18.8903 13.8122 18.8783 14.3915 18.7661 14.9538C18.7045 15.2625 18.8648 15.5839 19.1642 15.6811Z";

export function SlaIcon({ type }) {
  const arcs = type === 'overdue'
    ? [{ d: SLA_ARC_RIGHT,  fill: '#DE5F73' }]
    : type === 'warning'
    ? [{ d: SLA_ARC_BOTTOM, fill: '#F1BD6C' }, { d: SLA_ARC_RIGHT, fill: '#F1BD6C' }]
    : [{ d: SLA_ARC_LEFT,   fill: '#6D6E6F' }, { d: SLA_ARC_BOTTOM, fill: '#6D6E6F' }, { d: SLA_ARC_RIGHT, fill: '#6D6E6F' }];
  return (
    <svg viewBox="8 8 12 12" width="12" height="12" fill="none" aria-hidden="true">
      <path d={SLA_RING} fill="var(--border)"/>
      {arcs.map((a, i) => <path key={i} d={a.d} fill={a.fill}/>)}
    </svg>
  );
}

// ─── Priority pill ────────────────────────────────────────────────────────────

const PRIORITY_SENTIMENT = {
  Critical: { bg: 'var(--danger-background)',  text: 'var(--danger-text)' },
  High:     { bg: 'var(--warning-background)', text: 'var(--warning-text)' },
  Medium:   { bg: 'var(--warning-background)', text: 'var(--warning-text)' },
  Low:      { bg: 'var(--success-background)', text: 'var(--success-text)' },
};

export function PriorityPill({ priority }) {
  const iconSrc = PRIORITY_ICONS[priority];
  const { bg, text } = PRIORITY_SENTIMENT[priority] ?? PRIORITY_SENTIMENT.Medium;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 6px', borderRadius: 4,
      background: bg, color: text,
      fontSize: 12, fontWeight: 400, lineHeight: '16px', whiteSpace: 'nowrap',
    }}>
      {iconSrc && <img src={iconSrc} width={12} height={12} alt="" style={{ flexShrink: 0 }} />}
      {priority}
    </span>
  );
}

const PILL_BASE = {
  display: 'inline-flex', alignItems: 'center', gap: 4,
  padding: '2px 6px', borderRadius: 4,
  background: 'var(--background-medium)', color: 'var(--text)',
  fontSize: 12, fontWeight: 400, lineHeight: '16px', whiteSpace: 'nowrap',
};

export function StatusCell({ status }) {
  return (
    <span style={PILL_BASE}>
      <StatusIcon status={status} />
      {status}
    </span>
  );
}

export function IssueTypePill({ type }) {
  return (
    <span style={PILL_BASE}>
      {type}
    </span>
  );
}

// ─── SLA cell ─────────────────────────────────────────────────────────────────

export const SLA_TEXT_COLOR = { normal: 'var(--text-weak)', warning: 'var(--text-weak)', overdue: 'var(--danger-text)' };

export function SlaCell({ sla, slaType }) {
  return (
    <span style={{ ...typoUpdated, display: 'flex', alignItems: 'center', gap: 6, color: SLA_TEXT_COLOR[slaType] }}>
      <SlaIcon type={slaType} />
      {sla}
    </span>
  );
}

// ─── Person cell ──────────────────────────────────────────────────────────────

export function PersonCell({ person, nameOnly = false }) {
  if (!person) {
    if (nameOnly) return <span style={{ ...typoPerson, color: 'var(--text-disabled)' }}>—</span>;
    return (
      <span className="flex items-center gap-2" style={{ ...typoPerson, color: 'var(--text-disabled)' }}>
        <span style={{ width: 24, height: 24, flexShrink: 0, borderRadius: '50%', border: '1px dashed var(--border-strong)', background: 'var(--background-medium)' }} />
        Unassigned
      </span>
    );
  }
  if (nameOnly) {
    return <span className="truncate" style={typoPerson}>{person.name}</span>;
  }
  return (
    <span className="flex items-center gap-2 truncate" style={typoPerson}>
      <Avatar name={person.name} size={24} bg={person.bg ? `#${person.bg}` : undefined} />
      <span className="truncate">{person.name}</span>
    </span>
  );
}
