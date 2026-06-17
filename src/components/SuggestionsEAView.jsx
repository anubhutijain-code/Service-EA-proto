import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import SubtleIconButton from '../ui/primitives/subtle_icon_button/subtle_icon_button';
import { StatusChip, Button } from '../ui';
import Modal, { ModalButton } from './ui/Modal';
import { useVersion } from '../contexts/VersionContext';
import { useFeatureFlags } from '../contexts/FeatureFlagContext';
import { SUGGESTIONS, JUMPSTART_SUGGESTIONS } from '../data/suggestions';
import { PublishArticleModal } from './SuggestionDraftView';
import { CheckboxUI } from './GoogleDriveSyncFlow';
import { persistPublishedArticle, uid } from './publishArticle';
import styles from './_suggestions_ea_view.module.scss';
import ticketHIcon from '../../assets/icons/TicketHorizontalIcon (16px).svg';
import closePaneIcon from '../../assets/icons/closepane.svg';

// ── Icons ──────────────────────────────────────────────────────────────────────

function UploadSourceIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor"
      strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.5 1.25H3.25A1 1 0 0 0 2.25 2.25v7.5a1 1 0 0 0 1 1h5.5a1 1 0 0 0 1-1V4.5z" />
      <path d="M6.5 1.25V4.5h3.25" />
      <path d="M6 9V6M4.85 7.15L6 6l1.15 1.15" />
    </svg>
  );
}

function PortfolioMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor"
      strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 4.5a1 1 0 0 1 1-1h2.3l.9-1H8a1 1 0 0 1 1 1V8.5a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4.5Z" />
    </svg>
  );
}

function BookMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor"
      strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 10.5V2M2 1.5h3a1 1 0 0 1 1 1v8a2 2 0 0 0-2-.5H2a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5Z" />
      <path d="M10 1.5H7a1 1 0 0 0-1 1v8a2 2 0 0 1 2-.5h2a.5.5 0 0 0 .5-.5V2a.5.5 0 0 0-.5-.5Z" />
    </svg>
  );
}

function PencilMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor"
      strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8.5 1.5L10.5 3.5L3.5 10.5H1.5V8.5L8.5 1.5Z" />
    </svg>
  );
}

function IterateMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor"
      strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9.5 2.5A4 4 0 0 0 2.5 6" />
      <path d="M2.5 9.5A4 4 0 0 0 9.5 6" />
      <polyline points="9.5,1 9.5,3.5 7,3.5" />
      <polyline points="2.5,11 2.5,8.5 5,8.5" />
    </svg>
  );
}

function ThumbsUpIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 7.5V2.5a1 1 0 0 1 1-1h.3L9 6v7H3.5A1.5 1.5 0 0 1 2 11.5V9A1.5 1.5 0 0 1 3.5 7.5H5Z" />
      <path d="M9 6h3A1.5 1.5 0 0 1 13.5 7.5l-1 5.5H9" />
    </svg>
  );
}

function ThumbsDownIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 8.5V13.5a1 1 0 0 1-1 1h-.3L7 10V3h5.5A1.5 1.5 0 0 1 14 4.5V7A1.5 1.5 0 0 1 12.5 8.5H11Z" />
      <path d="M7 10H4A1.5 1.5 0 0 1 2.5 8.5l1-5.5H7" />
    </svg>
  );
}

function ArchiveIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="1.5" y="2" width="13" height="3" rx="1" />
      <path d="M2.5 5v7.5A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5V5" />
      <path d="M6.5 8.5h3" />
    </svg>
  );
}

function PaneForwardIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 3L11 8L6 13" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13.5 6A6 6 0 1 0 12 11.5" />
      <polyline points="13.5,2.5 13.5,6 10,6" />
    </svg>
  );
}

function CompleteIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M7.99951 0.00354004C3.58851 0.00354004 -0.000488281 3.55754 -0.000488281 7.96854C-0.000488281 12.3795 3.58851 15.9685 7.99951 15.9685C12.4105 15.9685 15.9995 12.3795 15.9995 7.96854C15.9995 3.55754 12.4105 0.00354004 7.99951 0.00354004ZM7.99951 14.9685C4.13951 14.9685 0.999512 11.8285 0.999512 7.96854C0.999512 4.10854 4.13951 0.96854 7.99951 0.96854C11.8595 0.96854 14.9995 4.10854 14.9995 7.96854C14.9995 11.8285 11.8595 14.9685 7.99951 14.9685ZM11.35 5.72354C11.4444 5.81649 11.498 5.94309 11.4992 6.07555C11.5003 6.20801 11.4488 6.3355 11.356 6.43004L6.75251 11.106C6.70594 11.1533 6.65045 11.1908 6.58924 11.2164C6.52804 11.2421 6.46236 11.2552 6.39601 11.2552C6.32967 11.2552 6.26398 11.2421 6.20278 11.2164C6.14158 11.1908 6.08608 11.1533 6.03951 11.106L4.14301 9.17904C4.09698 9.13222 4.06063 9.0768 4.03602 9.01593C4.01141 8.95507 3.99903 8.88995 3.99959 8.8243C4.00014 8.75865 4.01363 8.69375 4.03927 8.63331C4.0649 8.57287 4.1022 8.51807 4.14901 8.47204C4.19583 8.42601 4.25125 8.38966 4.31212 8.36505C4.37299 8.34044 4.4381 8.32806 4.50375 8.32862C4.56941 8.32917 4.6343 8.34266 4.69474 8.36829C4.75519 8.39393 4.80998 8.43122 4.85601 8.47804L6.39601 10.043L10.643 5.72904C10.736 5.6345 10.8627 5.58076 10.9953 5.57964C11.1279 5.57851 11.2555 5.6306 11.35 5.72354Z" fill="currentColor"/>
    </svg>
  );
}

function DismissIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M7.98 0C10.125 0 12.1353 0.82996 13.6353 2.33496C15.1602 3.83493 16 5.85005 16 8C16 10.15 15.1602 12.16 13.6353 13.665C12.1353 15.17 10.125 16 7.98 16C5.835 16 3.82518 15.17 2.3252 13.665C0.825195 12.165 0 10.15 0 8C3.1227e-05 5.85005 0.825225 3.83493 2.3252 2.33496C3.82516 0.830075 5.8351 2.07869e-05 7.98 0ZM7.98 1C6.10505 1.00002 4.34513 1.72512 3.03516 3.04004C1.72519 4.35501 1.00003 6.11505 1 8C1 9.885 1.72518 11.645 3.03516 12.96C4.34514 14.275 6.1 15 7.98 15C9.86 15 11.6152 14.275 12.9302 12.96C14.2651 11.64 15 9.88495 15 8C15 6.11505 14.2651 4.35501 12.9302 3.04004C11.6152 1.72504 9.855 1 7.98 1ZM9.7202 5.2202C10.0102 4.92525 10.4853 4.92523 10.7802 5.2202C11.0751 5.5102 11.0752 5.9853 10.7802 6.28025L9.06005 8L10.7802 9.7202C11.0751 10.0102 11.0752 10.4853 10.7802 10.7802C10.6352 10.9252 10.44 11 10.25 11C10.0601 11 9.8652 10.9251 9.7202 10.7802L8 9.06005L6.28025 10.7802C6.13525 10.9252 5.94 11 5.75 11C5.5601 11 5.3652 10.9251 5.2202 10.7802C4.92522 10.4902 4.92522 10.0152 5.2202 9.7202L6.93995 8L5.2202 6.28025C4.92522 5.99025 4.92522 5.5152 5.2202 5.2202C5.5102 4.92525 5.9853 4.92523 6.28025 5.2202L8 6.93995L9.7202 5.2202Z" fill="currentColor"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8.5L6.5 12L13 5" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4L12 12M12 4L4 12" />
    </svg>
  );
}

function EditPencilIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
      strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11.5 2L14 4.5L5 13.5H2.5V11L11.5 2Z" />
    </svg>
  );
}

function CardActionIcon({ type, size = 16 }) {
  if (type === 'edit') {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 0C3.589 0 0 3.589 0 8C0 9.779 0.5935 11.4845 1.6585 12.8705L0.0965 14.0255C0.0587483 14.0532 0.0300814 14.0915 0.0141343 14.1356C-0.00181275 14.1796 -0.00432168 14.2274 0.00692566 14.2729C0.018173 14.3184 0.04267 14.3595 0.0773104 14.391C0.111951 14.4225 0.155174 14.4431 0.2015 14.45L4.1375 15.0405C4.267 15.0605 4.3875 14.971 4.4065 14.8415L4.9975 10.906C5.00423 10.8597 4.99713 10.8125 4.97709 10.7703C4.95706 10.7281 4.92498 10.6927 4.8849 10.6687C4.84482 10.6446 4.79853 10.633 4.75184 10.6351C4.70515 10.6373 4.66015 10.6533 4.6225 10.681L2.865 11.9785C1.98096 10.8406 1.50073 9.44093 1.5 8C1.5 4.416 4.416 1.5 8 1.5C11.584 1.5 14.5 4.416 14.5 8C14.5 9.8965 13.6745 11.694 12.235 12.931C12.1603 12.9952 12.099 13.0735 12.0546 13.1614C12.0101 13.2493 11.9835 13.3451 11.9761 13.4434C11.9687 13.5416 11.9807 13.6403 12.0114 13.7339C12.0422 13.8275 12.091 13.9141 12.1552 13.9888C12.2849 14.1396 12.4692 14.2327 12.6676 14.2477C12.7658 14.2551 12.8645 14.2431 12.9581 14.2123C13.0517 14.1816 13.1383 14.1327 13.213 14.0685C14.0875 13.3175 14.7894 12.3864 15.2704 11.3389C15.7514 10.2913 16.0003 9.1522 16 7.9995C16 3.5885 12.41 0 7.9995 0H8Z" fill="currentColor"/>
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M15.217 0.783039C14.7151 0.282456 14.0351 0.00134277 13.3263 0.00134277C12.6174 0.00134277 11.9374 0.282456 11.4355 0.783039L5.236 6.98204C4.98264 7.23642 4.78941 7.54427 4.6705 7.88304L3.5625 11.047C3.4937 11.2409 3.48152 11.4504 3.52739 11.6509C3.57325 11.8515 3.67527 12.0348 3.8215 12.1795C3.96637 12.3254 4.14968 12.427 4.35009 12.4727C4.55049 12.5184 4.75975 12.5062 4.9535 12.4375L8.118 11.3305C8.45666 11.2112 8.76433 11.0177 9.0185 10.764L15.2175 4.56554C15.4667 4.31784 15.6642 4.02314 15.7986 3.69854C15.933 3.37393 16.0016 3.02587 16.0005 2.67454C16.0015 2.32323 15.9327 1.97522 15.7983 1.65064C15.6639 1.32605 15.4665 1.03134 15.2175 0.783539L15.217 0.783039ZM4.6225 11.4935C4.6095 11.498 4.5695 11.513 4.5285 11.472C4.51563 11.4604 4.50662 11.4451 4.50269 11.4282C4.49876 11.4113 4.50009 11.3937 4.5065 11.3775L5.522 8.47804L7.5225 10.479L4.6225 11.4935ZM14.51 3.85804L8.4125 9.95554L6.045 7.58754L12.1425 1.49004C12.2979 1.33455 12.4825 1.21127 12.6857 1.12727C12.8889 1.04327 13.1066 1.0002 13.3265 1.00054C13.7555 1.00054 14.184 1.16354 14.51 1.49004C14.8265 1.80604 15 2.22704 15 2.67404C15.0006 2.89397 14.9576 3.11184 14.8735 3.31506C14.7894 3.51829 14.6658 3.70283 14.51 3.85804ZM15 7.50004V12C15 13.6545 13.6545 15 12 15H4C2.3455 15 1 13.6545 1 12V4.00004C1 2.34554 2.3455 1.00004 4 1.00004H8.5C8.63261 1.00004 8.75979 1.05272 8.85355 1.14649C8.94732 1.24025 9 1.36743 9 1.50004C9 1.63265 8.94732 1.75982 8.85355 1.85359C8.75979 1.94736 8.63261 2.00004 8.5 2.00004H4C2.897 2.00004 2 2.89704 2 4.00004V12C2 13.103 2.897 14 4 14H12C13.103 14 14 13.103 14 12V7.50004C14 7.36743 14.0527 7.24025 14.1464 7.14649C14.2402 7.05272 14.3674 7.00004 14.5 7.00004C14.6326 7.00004 14.7598 7.05272 14.8536 7.14649C14.9473 7.24025 15 7.50004 15 7.50004Z" fill="currentColor"/>
    </svg>
  );
}

// ── Font helpers ───────────────────────────────────────────────────────────────

const SFT = '"SF Pro Text", -apple-system, BlinkMacSystemFont, sans-serif';
const SFD = '"SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif';
const SFM = '"SF Mono", ui-monospace, monospace';


// ── Hover card ────────────────────────────────────────────────────────────────

function statusSentiment(status) {
  if (status === 'Resolved') return 'success';
  if (status === 'In Progress') return 'info';
  if (status === 'On Hold') return 'warning';
  return 'neutral';
}

function TicketHoverCard({ ticket, anchorRect }) {
  const CARD_WIDTH = 300;
  const OFFSET = 8;

  let top = anchorRect.bottom + OFFSET;
  let left = anchorRect.left;

  if (left + CARD_WIDTH > window.innerWidth - 16) {
    left = window.innerWidth - CARD_WIDTH - 16;
  }
  if (top + 160 > window.innerHeight - 16) {
    top = anchorRect.top - 160 - OFFSET;
  }

  return createPortal(
    <div
      className={styles.HoverCard}
      style={{
        position: 'fixed',
        top,
        left,
        width: CARD_WIDTH,
        background: 'var(--background-weak)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        boxShadow: '0 16px 40px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.08)',
        zIndex: 99999,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <div style={{
        padding: '10px 14px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ fontFamily: SFT, fontSize: 13, fontWeight: 500, color: 'var(--text)', flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {ticket.title}
          </span>
          <StatusChip sentiment={statusSentiment(ticket.status)} size="md">
            {ticket.status}
          </StatusChip>
        </div>
        <span style={{ fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)' }}>
          {ticket.queue}
        </span>
      </div>
      <div style={{ padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <p style={{ margin: 0, fontFamily: SFT, fontSize: 11, fontWeight: 500, letterSpacing: '0.2px', color: 'var(--text-weak)' }}>
          Agent resolution
        </p>
        <p style={{ margin: 0, fontFamily: SFT, fontSize: 12, fontWeight: 400, lineHeight: '18px', color: 'var(--text)', fontStyle: 'italic' }}>
          "{ticket.quote}"
        </p>
      </div>
    </div>,
    document.body
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function TopicIcon({ type }) {
  return type === 'project' ? <PortfolioMiniIcon /> : <BookMiniIcon />;
}

function ActionChip({ type }) {
  const isEdit = type === 'edit';
  return (
    <StatusChip sentiment={isEdit ? 'warning' : 'info'} size="md">
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
        {isEdit ? <IterateMiniIcon /> : <PencilMiniIcon />}
        {isEdit ? 'Needs update' : 'New article'}
      </span>
    </StatusChip>
  );
}

function CardToolbarTooltip({ label, children }) {
  const [visible, setVisible] = useState(false);
  return (
    <div
      style={{ position: 'relative', display: 'flex' }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div style={{
          position: 'absolute',
          bottom: 'calc(100% + 6px)',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#1e1f21',
          color: '#fff',
          borderRadius: 4,
          padding: '6px 10px',
          fontSize: 12,
          fontWeight: 400,
          lineHeight: '16px',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          zIndex: 10,
          boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
        }}>
          {label}
          <div style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0,
            height: 0,
            borderLeft: '5px solid transparent',
            borderRight: '5px solid transparent',
            borderTop: '5px solid #1e1f21',
          }} />
        </div>
      )}
    </div>
  );
}

function SuggestionCard({ suggestion, selected, archiving, done, compact, paneOpen, index, onClick, onComplete, onDismiss, selectable, checked, onToggleSelect }) {
  const { actionType, title, sourceTickets, moreCount, origin, sourceCount } = suggestion;
  const isUpload = origin === 'upload';
  const sourceLine = isUpload
    ? `Uploaded content · ${sourceCount} resolved tickets`
    : `${sourceTickets.join(', ')}${moreCount > 0 ? ` +${moreCount} more` : ''}`;

  const className = [
    styles.SuggestionCard,
    selected && styles['SuggestionCard--selected'],
    archiving && styles['SuggestionCard--archiving'],
    done && styles['SuggestionCard--done'],
    compact && styles['SuggestionCard--compact'],
    compact && paneOpen && styles['SuggestionCard--paneOpen'],
  ].filter(Boolean).join(' ');

  const checkbox = selectable && (
    <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0, marginRight: compact ? 8 : 12 }}>
      <CheckboxUI checked={checked} onChange={() => onToggleSelect?.()} />
    </span>
  );

  return (
    <button type="button" onClick={onClick} className={className}>
      {checkbox}
      {compact ? (
        <>
          <span className={styles['SuggestionCard-rowNumber']}>
            {done ? (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M2 6.5L4.5 9L10 3.5" stroke="var(--color-success-text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : index}
          </span>
          <span className={styles['SuggestionCard-titleCell']}>
            <span className={styles['SuggestionCard-iconChipSmall']}>
              <CardActionIcon type={actionType} size={14} />
            </span>
            <span className={styles['SuggestionCard-titleCellText']}>{title}</span>
          </span>
          <span className={styles['SuggestionCard-actionCell']}>
            <span className={`${styles['SuggestionCard-actionPill']} ${styles[`SuggestionCard-actionPill--${actionType}`]}`}>
              {actionType === 'draft' ? 'New article' : 'Update'}
            </span>
          </span>
          <span className={styles['SuggestionCard-ticketsCell']}>
            {isUpload ? (
              <span className={styles['SuggestionCard-ticketPill']}>
                <UploadSourceIcon />
                Uploaded content
              </span>
            ) : (
              <>
                {sourceTickets.map(t => (
                  <span key={t} className={styles['SuggestionCard-ticketPill']}>
                    <img src={ticketHIcon} width={12} height={12} alt="" />
                    {t}
                  </span>
                ))}
                {moreCount > 0 && (
                  <span className={styles['SuggestionCard-ticketMorePill']}>+{moreCount} more</span>
                )}
              </>
            )}
          </span>
        </>
      ) : (
        <>
          <div className={styles['SuggestionCard-iconChip']}>
            <CardActionIcon type={actionType} />
          </div>
          <div className={styles['SuggestionCard-text']}>
            <p className={styles['SuggestionCard-title']} style={{
              margin: 0,
              fontFamily: SFT,
              fontSize: 14,
              fontWeight: 500,
              lineHeight: '20px',
              letterSpacing: '-0.15px',
              color: 'var(--text)',
            }}>
              {title}
            </p>
            <p className={styles['SuggestionCard-subtitle']} style={{
              margin: 0,
              fontFamily: SFT,
              fontSize: 12,
              fontWeight: 400,
              lineHeight: '18px',
              color: 'var(--text-weak)',
            }}>
              {sourceLine}
            </p>
          </div>
        </>
      )}
      <div className={styles['SuggestionCard-toolbar']}>
        <CardToolbarTooltip label="Mark as done">
          <button
            type="button"
            className={`${styles['SuggestionCard-toolbarBtn']} ${styles['SuggestionCard-toolbarBtn--success']}`}
            onClick={e => { e.stopPropagation(); onComplete?.(); }}
            aria-label="Mark as done"
          >
            <CompleteIcon />
          </button>
        </CardToolbarTooltip>
        <CardToolbarTooltip label="Dismiss">
          <button
            type="button"
            className={`${styles['SuggestionCard-toolbarBtn']} ${styles['SuggestionCard-toolbarBtn--danger']}`}
            onClick={e => { e.stopPropagation(); onDismiss?.(); }}
            aria-label="Dismiss"
          >
            <DismissIcon />
          </button>
        </CardToolbarTooltip>
      </div>
    </button>
  );
}

// ── Markdown renderer ──────────────────────────────────────────────────────────
// Lightweight line-based renderer for suggested article content. Handles ATX
// headings, bullet/numbered lists, fenced code blocks, and paragraphs. Not a
// full Markdown parser — just enough to render the suggestion preview cleanly.

function renderMarkdown(text) {
  const lines = (text ?? '').split('\n');
  const out = [];
  let list = null;       // { ordered: bool, items: [] }
  let code = null;       // string[] inside a fenced block
  let key = 0;

  const flushList = () => {
    if (!list) return;
    const Tag = list.ordered ? 'ol' : 'ul';
    out.push(
      <Tag key={`l${key++}`} style={{
        margin: '0 0 8px', paddingLeft: 22, textAlign: 'left',
        listStylePosition: 'outside', listStyleType: list.ordered ? 'decimal' : 'disc',
      }}>
        {list.items.map((it, i) => (
          <li key={i} style={{
            marginBottom: 4, fontFamily: SFT, fontSize: 14, fontWeight: 400, lineHeight: '22px',
            letterSpacing: '-0.15px', color: 'var(--text)', textAlign: 'left',
          }}>
            {it}
          </li>
        ))}
      </Tag>
    );
    list = null;
  };

  const flushCode = () => {
    if (code === null) return;
    out.push(
      <pre key={`c${key++}`} style={{
        margin: '0 0 12px', padding: '12px 14px', background: 'var(--background-medium)',
        borderRadius: 8, fontFamily: SFM, fontSize: 13, lineHeight: '20px',
        color: 'var(--text)', whiteSpace: 'pre-wrap', wordBreak: 'break-word',
      }}>
        {code.join('\n')}
      </pre>
    );
    code = null;
  };

  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');

    // Fenced code blocks
    if (line.trim().startsWith('```')) {
      if (code === null) { flushList(); code = []; }
      else { flushCode(); }
      continue;
    }
    if (code !== null) { code.push(raw); continue; }

    // Blank line
    if (line.trim() === '') { flushList(); continue; }

    // Headings
    const h = line.match(/^(#{1,3})\s+(.*)$/);
    if (h) {
      flushList();
      const level = h[1].length;
      const size = level === 1 ? 20 : level === 2 ? 16 : 14;
      out.push(
        <p key={`h${key++}`} style={{
          margin: out.length ? '12px 0 6px' : '0 0 6px',
          fontFamily: SFD, fontSize: size, fontWeight: 500,
          lineHeight: level === 1 ? '28px' : '22px',
          letterSpacing: level === 1 ? '0.35px' : '-0.1px',
          color: 'var(--text)', textAlign: 'left',
        }}>
          {h[2]}
        </p>
      );
      continue;
    }

    // List items
    const ul = line.match(/^\s*[-*]\s+(.*)$/);
    const ol = line.match(/^\s*\d+\.\s+(.*)$/);
    if (ul || ol) {
      const ordered = !!ol;
      if (!list || list.ordered !== ordered) { flushList(); list = { ordered, items: [] }; }
      list.items.push((ul ?? ol)[1]);
      continue;
    }

    // Paragraph
    flushList();
    out.push(
      <p key={`p${key++}`} style={{
        margin: '0 0 8px', fontFamily: SFT, fontSize: 14, fontWeight: 400,
        lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--text)', textAlign: 'left',
      }}>
        {line}
      </p>
    );
  }

  flushList();
  flushCode();
  return out;
}

// Drop a leading top-level (`# `) heading — the pane already shows the article
// title above the content, so we don't want it repeated in the preview.
function stripLeadingTitle(text) {
  const lines = (text ?? '').split('\n');
  let i = 0;
  while (i < lines.length && lines[i].trim() === '') i++;
  if (i < lines.length && /^#\s+/.test(lines[i])) {
    i++;
    while (i < lines.length && lines[i].trim() === '') i++;
    return lines.slice(i).join('\n');
  }
  return text ?? '';
}

// ── Detail-pane field table ──────────────────────────────────────────────────

function FieldRow({ label, multiline, children }) {
  return (
    <div className={`${styles.SuggestionFieldRow}${multiline ? ` ${styles['SuggestionFieldRow--multiline']}` : ''}`}>
      <div className={styles['SuggestionFieldRow-label']}>{label}</div>
      <div className={styles['SuggestionFieldRow-divider']} />
      <div className={styles['SuggestionFieldRow-value']}>{children}</div>
    </div>
  );
}

// ── Content diff (edit-type suggestions) ──────────────────────────────────────
// For "needs update" suggestions we show a line-level diff of the article body:
// unchanged lines render normally, removed lines struck-through/muted, added
// lines green — matching the per-block before/after treatment in Figma.

function stripMarker(line) {
  return line.replace(/^\s*(#{1,3}\s+|[-*]\s+|\d+\.\s+)/, '');
}

// Standard LCS line diff → ordered list of { type: 'equal'|'remove'|'add', line }.
function diffLines(a, b) {
  const A = (a ?? '').split('\n');
  const B = (b ?? '').split('\n');
  const n = A.length, m = B.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const ops = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) { ops.push({ type: 'equal', line: A[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { ops.push({ type: 'remove', line: A[i] }); i++; }
    else { ops.push({ type: 'add', line: B[j] }); j++; }
  }
  while (i < n) { ops.push({ type: 'remove', line: A[i] }); i++; }
  while (j < m) { ops.push({ type: 'add', line: B[j] }); j++; }
  return ops;
}

function renderDiff(original, suggested) {
  const ops = diffLines(original, suggested);
  const out = [];
  let key = 0;
  let buf = [];
  const flushEqual = () => {
    if (!buf.length) return;
    out.push(<div key={`eq${key++}`}>{renderMarkdown(buf.join('\n'))}</div>);
    buf = [];
  };
  for (const op of ops) {
    if (op.type === 'equal') { buf.push(op.line); continue; }
    flushEqual();
    if (op.line.trim() === '') continue;
    out.push(
      <p key={`d${key++}`} style={{
        margin: '0 0 4px', fontFamily: SFT, fontSize: 14, fontWeight: 400,
        lineHeight: '22px', letterSpacing: '-0.15px',
        color: op.type === 'remove' ? 'var(--text-disabled)' : 'var(--success-text)',
        textDecoration: op.type === 'remove' ? 'line-through' : 'none',
      }}>
        {stripMarker(op.line)}
      </p>
    );
  }
  flushEqual();
  return out;
}

// ── SuggestionsEAView ─────────────────────────────────────────────────────────

export default function SuggestionsEAView() {
  const { version } = useVersion();
  const { suggestionsTabs } = useFeatureFlags();
  const multiSelect = version === 'ga';
  // Jumpstart suggestions (from an uploaded ITSM export) only appear once the
  // KB-landing jumpstart flow has run — prepended above the ticket-derived ones.
  const jumpstartDone = (() => {
    try { return localStorage.getItem('kb_jumpstart_done') === 'true'; }
    catch { return false; }
  })();
  const allSuggestions = jumpstartDone ? [...JUMPSTART_SUGGESTIONS, ...SUGGESTIONS] : SUGGESTIONS;
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [batchPublishOpen, setBatchPublishOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(allSuggestions[0].id);
  const [paneClosing, setPaneClosing] = useState(false);
  const [paneOpening, setPaneOpening] = useState(false);
  const [createdMap, setCreatedMap] = useState(() => {
    try { return JSON.parse(localStorage.getItem('kb_suggestions_created') || '{}'); }
    catch { return {}; }
  });
  const [hoverState, setHoverState] = useState(null);
  const [viewMode, setViewMode] = useState('compact');
  const [archivedIds, setArchivedIds] = useState(new Set());
  const [archivingIds, setArchivingIds] = useState(new Set());
  const [doneIds, setDoneIds] = useState(new Set());
  const [rejectPendingId, setRejectPendingId] = useState(null);
  const [rejectFeedback, setRejectFeedback] = useState('');
  const [activeTab, setActiveTab] = useState('needs-review');
  const [acceptedIds, setAcceptedIds] = useState(new Set());
  // Rejections from the article-page Suggestion tab are persisted; seed from there.
  const [rejectedIds, setRejectedIds] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem('kb_suggestions_rejected') || '[]')); }
    catch { return new Set(); }
  });
  // Suggestions resolved into the KB — drafts published as new articles, or
  // edits applied to existing articles (both persisted across navigation).
  const [publishedIds, setPublishedIds] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem('kb_suggestions_published') || '[]')); }
    catch { return new Set(); }
  });
  const [updatedIds, setUpdatedIds] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem('kb_suggestions_updated') || '[]')); }
    catch { return new Set(); }
  });
  // Direct-publish flow (skip the editor): draft → folder picker, edit → confirm.
  const [publishDraftOpen, setPublishDraftOpen] = useState(false);
  const [publishEditOpen, setPublishEditOpen] = useState(false);
  const navigate = useNavigate();

  // A suggestion that produced a KB change (published draft or applied edit).
  const isResolved = (id) => publishedIds.has(id) || updatedIds.has(id);

  const visible = allSuggestions.filter(s => {
    if (archivedIds.has(s.id)) return false;
    if (suggestionsTabs) {
      if (activeTab === 'needs-review') return !acceptedIds.has(s.id) && !rejectedIds.has(s.id) && !isResolved(s.id);
      if (activeTab === 'accepted')     return acceptedIds.has(s.id) || isResolved(s.id);
      if (activeTab === 'rejected')     return rejectedIds.has(s.id);
    }
    return !acceptedIds.has(s.id) && !rejectedIds.has(s.id) && !isResolved(s.id);
  });
  const selected = visible.find(s => s.id === selectedId) ?? null;

  const needsReviewCount = allSuggestions.filter(s => !archivedIds.has(s.id) && !acceptedIds.has(s.id) && !rejectedIds.has(s.id) && !isResolved(s.id)).length;
  const acceptedCount = new Set([...acceptedIds, ...publishedIds, ...updatedIds]).size;
  const rejectedCount = rejectedIds.size;

  function handleArchive() {
    if (!selected) return;
    // EA + GA share the same flow: dismissing opens the reject-feedback modal.
    setRejectPendingId(selected.id);
    setRejectFeedback('');
  }

  function handleRequestReject(id) {
    setRejectPendingId(id);
    setRejectFeedback('');
  }

  function handleConfirmReject() {
    if (!rejectPendingId) return;
    handleArchiveById(rejectPendingId);
    setRejectPendingId(null);
    setRejectFeedback('');
  }

  function handleClosePane() {
    setPaneClosing(true);
    setTimeout(() => {
      setSelectedId(null);
      setPaneClosing(false);
    }, 260);
  }

  function handleSelectCard(id) {
    if (selectedId === null) {
      setPaneOpening(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setPaneOpening(false)));
    }
    setSelectedId(id);
    setPaneClosing(false);
  }

  // After a suggestion resolves, keep the pane open on the next visible card.
  function selectNextAfter(id) {
    const idx = visible.findIndex(s => s.id === id);
    const remaining = visible.filter(s => s.id !== id);
    const next = remaining[idx] ?? remaining[idx - 1] ?? null;
    if (next) setSelectedId(next.id);
    else handleClosePane();
  }

  // "Edit" — kick off the full create/update-article flow (opens the editor).
  // EA + GA share this flow.
  function handleEdit() {
    if (!selected) return;
    if (selected.actionType === 'draft') {
      navigate(`/suggestions/${selected.id}/draft`);
    } else {
      const { projectId, articleId } = selected.linkedArticle;
      navigate(`/knowledge-base/${projectId}/${articleId}?suggestion=${selected.id}`);
    }
  }

  // "Accept & publish" — publish directly without opening the editor.
  function handleAcceptPublish() {
    if (!selected) return;
    if (selected.actionType === 'draft') setPublishDraftOpen(true);
    else setPublishEditOpen(true);
  }

  // Build the article object persisted when a draft suggestion is published.
  function buildArticle(suggestion, folder) {
    return {
      id: uid('article'),
      projectId: folder.id,
      title: suggestion.title,
      body: suggestion.suggestedContent,
      content: [],
      status: 'Published',
      category: 'IT Policies',
      author: 'Chris Lawson',
      updatedAt: new Date().toISOString().split('T')[0],
      source: 'internal',
      sourceType: 'internal',
      fromSuggestion: true,
      suggestionId: suggestion.id,
      sourceTickets: suggestion.tickets,
    };
  }

  // Record an edit suggestion as applied to its existing article.
  function recordUpdated(id) {
    try {
      const updated = JSON.parse(localStorage.getItem('kb_suggestions_updated') || '[]');
      if (!updated.includes(id)) {
        updated.push(id);
        localStorage.setItem('kb_suggestions_updated', JSON.stringify(updated));
      }
    } catch { /* localStorage unavailable */ }
  }

  function handleConfirmPublishDraft(folder) {
    if (!selected) return;
    persistPublishedArticle(buildArticle(selected, folder), folder);
    setPublishedIds(prev => new Set([...prev, selected.id]));
    setPublishDraftOpen(false);
    selectNextAfter(selected.id);
  }

  // ── GA multi-select: batch-create the selected suggestions ──────────────────
  function toggleRow(id) {
    setSelectedRows(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function handleBatchCreate(folder) {
    const ids = [...selectedRows];
    const newlyPublished = [];
    const newlyUpdated = [];
    ids.forEach(id => {
      const s = allSuggestions.find(x => x.id === id);
      if (!s) return;
      if (s.actionType === 'draft') {
        persistPublishedArticle(buildArticle(s, folder), folder);
        newlyPublished.push(id);
      } else {
        recordUpdated(id);
        newlyUpdated.push(id);
      }
    });
    if (newlyPublished.length) setPublishedIds(prev => new Set([...prev, ...newlyPublished]));
    if (newlyUpdated.length) setUpdatedIds(prev => new Set([...prev, ...newlyUpdated]));
    setSelectedRows(new Set());
    setBatchPublishOpen(false);
  }

  function handleConfirmPublishEdit() {
    if (!selected) return;
    const id = selected.id;
    try {
      const updated = JSON.parse(localStorage.getItem('kb_suggestions_updated') || '[]');
      if (!updated.includes(id)) {
        updated.push(id);
        localStorage.setItem('kb_suggestions_updated', JSON.stringify(updated));
      }
    } catch { /* localStorage unavailable */ }
    setUpdatedIds(prev => new Set([...prev, id]));
    setPublishEditOpen(false);
    selectNextAfter(id);
  }

  function handleArchiveById(id) {
    const remaining = visible.filter(s => s.id !== id);
    setArchivingIds(prev => new Set([...prev, id]));
    if (selectedId === id) {
      const idx = visible.findIndex(s => s.id === id);
      const next = remaining[idx] ?? remaining[idx - 1] ?? null;
      if (next) setSelectedId(next.id);
      else handleClosePane();
    }
    setTimeout(() => {
      if (suggestionsTabs) {
        setRejectedIds(prev => new Set([...prev, id]));
      } else {
        setArchivedIds(prev => new Set([...prev, id]));
      }
      setArchivingIds(prev => { const s = new Set(prev); s.delete(id); return s; });
    }, 400);
  }

  function handleUnaccept(id) {
    const remaining = visible.filter(s => s.id !== id);
    if (selectedId === id) {
      const idx = visible.findIndex(s => s.id === id);
      const next = remaining[idx] ?? remaining[idx - 1] ?? null;
      if (next) setSelectedId(next.id);
      else handleClosePane();
    }
    setAcceptedIds(prev => { const s = new Set(prev); s.delete(id); return s; });
  }

  function handleUnreject(id) {
    const remaining = visible.filter(s => s.id !== id);
    if (selectedId === id) {
      const idx = visible.findIndex(s => s.id === id);
      const next = remaining[idx] ?? remaining[idx - 1] ?? null;
      if (next) setSelectedId(next.id);
      else handleClosePane();
    }
    setRejectedIds(prev => { const s = new Set(prev); s.delete(id); return s; });
  }

  function handleCompleteCard(suggestion) {
    const id = suggestion.id;

    // Un-accept: already accepted → move back to Needs review
    if (suggestionsTabs && acceptedIds.has(id)) {
      handleUnaccept(id);
      return;
    }

    if (version === 'ea') {
      if (doneIds.has(id)) return;
      setDoneIds(prev => new Set([...prev, id]));

      const wasSelected = selectedId === id;
      const currentVisible = visible;

      setTimeout(() => {
        setArchivingIds(prev => new Set([...prev, id]));
        if (wasSelected) {
          const idx = currentVisible.findIndex(s => s.id === id);
          const remaining = currentVisible.filter(s => s.id !== id);
          const next = remaining[idx] ?? remaining[idx - 1] ?? null;
          if (next) setSelectedId(next.id);
          else handleClosePane();
        }
        setTimeout(() => {
          if (suggestionsTabs) {
            setAcceptedIds(prev => new Set([...prev, id]));
          } else {
            setArchivedIds(prev => new Set([...prev, id]));
          }
          setArchivingIds(prev => { const s = new Set(prev); s.delete(id); return s; });
          setDoneIds(prev => { const s = new Set(prev); s.delete(id); return s; });
        }, 400);
      }, 1000);

      return;
    }

    // GA / Vision
    if (suggestionsTabs) {
      const remaining = visible.filter(s => s.id !== id);
      setArchivingIds(prev => new Set([...prev, id]));
      if (selectedId === id) {
        const idx = visible.findIndex(s => s.id === id);
        const next = remaining[idx] ?? remaining[idx - 1] ?? null;
        if (next) setSelectedId(next.id);
        else handleClosePane();
      }
      setTimeout(() => {
        setAcceptedIds(prev => new Set([...prev, id]));
        setArchivingIds(prev => { const s = new Set(prev); s.delete(id); return s; });
      }, 400);
      return;
    }

    if (suggestion.actionType === 'draft') {
      if (!createdMap[suggestion.id]) {
        const entry = { by: 'You', at: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) };
        const updated = { ...createdMap, [suggestion.id]: entry };
        setCreatedMap(updated);
        localStorage.setItem('kb_suggestions_created', JSON.stringify(updated));
      }
      navigate(`/knowledge-base/${suggestion.targetProjectId}/new`);
    } else {
      const { projectId, articleId } = suggestion.linkedArticle;
      navigate(`/knowledge-base/${projectId}/${articleId}`);
    }
  }

  function handleRefresh() {
    localStorage.removeItem('kb_suggestions_created');
    localStorage.removeItem('kb_suggestions_published');
    localStorage.removeItem('kb_suggestions_updated');
    localStorage.removeItem('kb_suggestions_rejected');
    setCreatedMap({});
    setArchivedIds(new Set());
    setArchivingIds(new Set());
    setDoneIds(new Set());
    setAcceptedIds(new Set());
    setRejectedIds(new Set());
    setPublishedIds(new Set());
    setUpdatedIds(new Set());
    setPublishDraftOpen(false);
    setPublishEditOpen(false);
    setActiveTab('needs-review');
    setSelectedId(SUGGESTIONS[0].id);
    setPaneClosing(false);
    setPaneOpening(false);
  }

  return (
    <div className={styles.SuggestionsRoot} style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', background: 'var(--background-weak)' }}>

      {/* ── Page header (full width) ── */}
      <div style={{
        flexShrink: 0,
        padding: '16px 24px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 8,
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <p style={{
            margin: 0,
            fontFamily: SFD,
            fontSize: 20,
            fontWeight: 500,
            lineHeight: '28px',
            letterSpacing: '0.38px',
            color: 'var(--text)',
          }}>
            Suggestions
          </p>
          <p style={{
            margin: 0,
            fontFamily: SFT,
            fontSize: 14,
            fontWeight: 400,
            lineHeight: '22px',
            letterSpacing: '-0.15px',
            color: 'var(--text-weak)',
          }}>
            Patterns detected across your ticket history.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ fontFamily: SFT, fontSize: 12, fontWeight: 400, color: 'var(--text-disabled)', marginRight: 4 }}>
            Prototype settings
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 2, marginRight: 4 }}>
            <button
              onClick={() => setViewMode('list')}
              aria-label="List view"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 28, height: 28, borderRadius: 6, border: 'none', cursor: 'pointer',
                background: viewMode === 'list' ? 'var(--background-medium)' : 'none',
                color: viewMode === 'list' ? 'var(--text)' : 'var(--text-weak)',
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <rect x="0" y="1" width="12" height="1.5" rx="0.75" fill="currentColor"/>
                <rect x="0" y="5.25" width="12" height="1.5" rx="0.75" fill="currentColor"/>
                <rect x="0" y="9.5" width="12" height="1.5" rx="0.75" fill="currentColor"/>
              </svg>
            </button>
            <button
              onClick={() => setViewMode('compact')}
              aria-label="Compact view"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 28, height: 28, borderRadius: 6, border: 'none', cursor: 'pointer',
                background: viewMode === 'compact' ? 'var(--background-medium)' : 'none',
                color: viewMode === 'compact' ? 'var(--text)' : 'var(--text-weak)',
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <rect x="0" y="1" width="12" height="1" rx="0.5" fill="currentColor"/>
                <rect x="0" y="3.5" width="12" height="1" rx="0.5" fill="currentColor"/>
                <rect x="0" y="6" width="12" height="1" rx="0.5" fill="currentColor"/>
                <rect x="0" y="8.5" width="12" height="1" rx="0.5" fill="currentColor"/>
                <rect x="0" y="11" width="12" height="1" rx="0.5" fill="currentColor"/>
              </svg>
            </button>
          </div>
          <SubtleIconButton aria-label="Refresh suggestions" onClick={handleRefresh}>
            <RefreshIcon />
          </SubtleIconButton>
        </div>
      </div>

      {/* ── Content: list + pane ── */}
      <div className={styles.SuggestionsContent}>

        {/* Left list panel */}
        <div className={styles.SuggestionsLeft} style={(selected || paneClosing) ? undefined : { borderRight: 'none', maxWidth: 'none' }}>
          {/* Toolbar: tabs (flag ON) or filter/sort/view (flag OFF) */}
          {suggestionsTabs && (
            <div className={styles.SuggestionsTabBar}>
              {[
                { id: 'needs-review', label: 'Needs review', count: needsReviewCount },
                { id: 'accepted',     label: 'Accepted',     count: acceptedCount },
                { id: 'rejected',     label: 'Rejected',     count: rejectedCount },
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => { setActiveTab(tab.id); setSelectedId(null); setPaneClosing(false); }}
                  className={`${styles['SuggestionsTabBar-tab']}${activeTab === tab.id ? ` ${styles['SuggestionsTabBar-tab--active']}` : ''}`}
                >
                  {tab.label}
                  <span className={styles['SuggestionsTabBar-tabCount']}>{tab.count}</span>
                </button>
              ))}
            </div>
          )}
          {viewMode === 'compact' && (
            <div className={`${styles.SuggestionsCompactHeader}${(selected || paneClosing) ? ` ${styles['SuggestionsCompactHeader--paneOpen']}` : ''}`}>
              <span className={`${styles['SuggestionsCompactHeader-cell']} ${styles['SuggestionsCompactHeader-cellNumber']}`}>#</span>
              <span className={`${styles['SuggestionsCompactHeader-cell']} ${styles['SuggestionsCompactHeader-cellTitle']}`}>
                {suggestionsTabs && activeTab === 'accepted' ? 'Accepted suggestions' : suggestionsTabs && activeTab === 'rejected' ? 'Rejected suggestions' : 'Content gaps'}
              </span>
              <span className={`${styles['SuggestionsCompactHeader-cell']} ${styles['SuggestionsCompactHeader-cellAction']}`}>Action type</span>
              <span className={`${styles['SuggestionsCompactHeader-cell']} ${styles['SuggestionsCompactHeader-cellTickets']}`}>Source tickets</span>
            </div>
          )}
          <div className={styles.SuggestionsListScroll}>
            {visible.map((s, i) => (
              <SuggestionCard
                key={s.id}
                suggestion={s}
                index={i + 1}
                paneOpen={!!(selected || paneClosing)}
                selected={selectedId === s.id}
                archiving={archivingIds.has(s.id)}
                done={doneIds.has(s.id)}
                compact={viewMode === 'compact'}
                selectable={multiSelect}
                checked={selectedRows.has(s.id)}
                onToggleSelect={() => toggleRow(s.id)}
                onClick={() => handleSelectCard(s.id)}
                onComplete={() => {
                  if (s.actionType === 'draft') navigate(`/suggestions/${s.id}/draft`);
                  else navigate(`/knowledge-base/${s.linkedArticle.projectId}/${s.linkedArticle.articleId}?suggestion=${s.id}`);
                }}
                onDismiss={() => handleRequestReject(s.id)}
              />
            ))}
          </div>
          {multiSelect && selectedRows.size > 0 && (
            <div style={{
              flexShrink: 0,
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 16px',
              borderTop: '1px solid var(--border)',
              background: 'var(--background-weak)',
            }}>
              <span style={{ fontFamily: SFT, fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>
                {selectedRows.size} selected
              </span>
              <div style={{ flex: 1 }} />
              <button
                type="button"
                onClick={() => setSelectedRows(new Set())}
                style={{
                  border: 'none', background: 'transparent', cursor: 'pointer',
                  fontFamily: SFT, fontSize: 13, fontWeight: 500, color: 'var(--text-weak)',
                  padding: '0 4px',
                }}
              >
                Clear
              </button>
              <Button variant="primary" size="sm" onClick={() => setBatchPublishOpen(true)}>
                Create {selectedRows.size} {selectedRows.size === 1 ? 'article' : 'articles'}
              </Button>
            </div>
          )}
        </div>

      {/* ── Right detail pane ── */}
      {(selected || paneClosing) && (
        <div
          className={styles.SuggestionsPane}
          style={{
            transform: (paneClosing || paneOpening) ? 'translateX(100%)' : 'translateX(0)',
            transition: 'transform 240ms cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        >
          <div key={selected?.id} className={styles.SuggestionsPaneContent}>
          {/* Action bar */}
          <div style={{
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px 32px 0',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {(selected && doneIds.has(selected.id)) || (suggestionsTabs && selected && acceptedIds.has(selected.id)) || (selected && isResolved(selected.id)) ? (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={(suggestionsTabs && selected && acceptedIds.has(selected.id)) ? () => handleCompleteCard(selected) : undefined}
                  style={{
                    background: 'var(--color-success-background)',
                    borderColor: 'var(--color-success-text)',
                    color: 'var(--color-success-text)',
                  }}
                >
                  <span style={{ display: 'flex' }}><CheckIcon /></span>
                  {selected && isResolved(selected.id) ? 'Published' : 'Suggestion accepted'}
                </Button>
              ) : (
                <>
                  <Button variant="secondary" size="sm" onClick={handleAcceptPublish}>
                    <span style={{ color: 'var(--success-text)', display: 'flex' }}><CheckIcon /></span>
                    Accept &amp; publish
                  </Button>
                  <Button variant="secondary" size="sm" onClick={handleEdit}>
                    <span style={{ display: 'flex' }}><EditPencilIcon /></span>
                    Edit
                  </Button>
                </>
              )}
              {suggestionsTabs && selected && rejectedIds.has(selected.id) ? (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleUnreject(selected.id)}
                  style={{
                    background: 'var(--color-error-background, var(--danger-background))',
                    borderColor: 'var(--color-error-text, var(--danger-text))',
                    color: 'var(--color-error-text, var(--danger-text))',
                  }}
                >
                  <span style={{ display: 'flex' }}><XIcon /></span>
                  Suggestion rejected
                </Button>
              ) : (
                <Button variant="secondary" size="sm" onClick={handleArchive}>
                  <span style={{ color: 'var(--danger-text)', display: 'flex' }}><XIcon /></span>
                  Dismiss
                </Button>
              )}
            </div>
            <SubtleIconButton aria-label="Close detail pane" onClick={handleClosePane}>
              <img src={closePaneIcon} width={16} height={16} alt="" />
            </SubtleIconButton>
          </div>

          {/* Pane body */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 32px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Title */}
          {selected && <p style={{
              margin: 0,
              fontFamily: SFD,
              fontSize: 20,
              fontWeight: 500,
              lineHeight: '28px',
              letterSpacing: '0.38px',
              color: 'var(--text)',
              flexShrink: 0,
            }}>
              {selected.title}
            </p>}

            {/* Field table */}
          {selected && <div className={styles.SuggestionFieldTable}>
              <FieldRow label="Suggestion type">
                <ActionChip type={selected.actionType} />
              </FieldRow>
              <FieldRow label="Summary" multiline>
                <span style={{
                  fontFamily: SFT, fontSize: 14, fontWeight: 400, lineHeight: '22px',
                  letterSpacing: '-0.15px', color: 'var(--text)',
                }}>
                  {selected.description}
                </span>
              </FieldRow>
              <FieldRow label="Content source" multiline>
                {selected.origin === 'upload' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <div style={{
                      display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: 6,
                      height: 24, padding: '0 8px 0 6px',
                      background: 'var(--background-medium)', borderRadius: 4,
                    }}>
                      <span style={{ display: 'flex', color: 'var(--text-weak)' }}><UploadSourceIcon /></span>
                      <span style={{ fontFamily: SFT, fontSize: 14, fontWeight: 400, color: 'var(--text)', letterSpacing: '-0.15px', whiteSpace: 'nowrap' }}>
                        {selected.uploadName}
                      </span>
                    </div>
                    <span style={{ fontFamily: SFT, fontSize: 12, fontWeight: 400, lineHeight: '18px', color: 'var(--text-weak)' }}>
                      Derived from {selected.sourceCount} resolved tickets in your uploaded history
                    </span>
                  </div>
                ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {selected.tickets.map(t => (
                    <div
                      key={t.id}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        height: 24,
                        padding: '0 8px 0 4px',
                        background: hoverState?.ticket?.id === t.id ? 'var(--background-hover)' : 'var(--background-medium)',
                        borderRadius: 4,
                        cursor: 'default',
                      }}
                      onMouseEnter={e => setHoverState({ ticket: t, rect: e.currentTarget.getBoundingClientRect() })}
                      onMouseLeave={() => setHoverState(null)}
                    >
                      <img src={ticketHIcon} width={16} height={16} alt="" />
                      <span style={{
                        fontFamily: SFT, fontSize: 14, fontWeight: 400, color: 'var(--text)',
                        letterSpacing: '-0.15px', whiteSpace: 'nowrap',
                      }}>
                        {t.id}
                      </span>
                    </div>
                  ))}
                </div>
                )}
              </FieldRow>
              <FieldRow label="Knowledge base">
                <button
                  type="button"
                  onClick={() => {
                    if (selected.actionType === 'draft') {
                      navigate(`/knowledge-base/${selected.targetProjectId}`);
                    } else {
                      const { projectId, articleId } = selected.linkedArticle;
                      navigate(`/knowledge-base/${projectId}/${articleId}`);
                    }
                  }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4, height: 24,
                    padding: '0 8px 0 6px', background: 'var(--background-medium)',
                    borderRadius: 4, border: 'none', cursor: 'pointer',
                  }}
                >
                  <span style={{ display: 'flex', color: 'var(--text-weak)' }}>
                    <TopicIcon type={selected.topicType} />
                  </span>
                  <span style={{
                    fontFamily: SFT, fontSize: 14, fontWeight: 400, color: 'var(--text)',
                    letterSpacing: '-0.15px', whiteSpace: 'nowrap',
                  }}>
                    {selected.topic}
                  </span>
                </button>
              </FieldRow>
            </div>}

            {/* Suggested content — full width, formatted */}
          {selected && <div className={styles.SuggestionContentSection}>
              <p className={styles['SuggestionContentSection-label']}>Suggested content</p>
              <div className={styles['SuggestionContentSection-body']}>
                {selected.originalContent
                  ? renderDiff(selected.originalContent, selected.suggestedContent)
                  : renderMarkdown(stripLeadingTitle(selected.suggestedContent))}
              </div>
            </div>}
          </div>
          </div>{/* end SuggestionsPaneContent */}
        </div>
      )}

      </div>{/* end SuggestionsContent */}

      {hoverState && (
        <TicketHoverCard ticket={hoverState.ticket} anchorRect={hoverState.rect} />
      )}

      <Modal
        open={rejectPendingId !== null}
        onClose={() => setRejectPendingId(null)}
        title="Reject suggestion"
        size="sm"
        footer={
          <>
            <ModalButton variant="secondary" onClick={() => setRejectPendingId(null)}>
              Cancel
            </ModalButton>
            <ModalButton variant="primary" onClick={handleConfirmReject}>
              Confirm
            </ModalButton>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p style={{ margin: 0, fontFamily: SFT, fontSize: 12, lineHeight: '18px', color: 'var(--text-weak)' }}>
            This action cannot be undone.
          </p>
          <textarea
            value={rejectFeedback}
            onChange={e => setRejectFeedback(e.target.value)}
            placeholder="Please share your reasons for rejecting this suggestion."
            style={{
              width: '100%',
              height: 70,
              resize: 'none',
              fontFamily: SFT,
              fontSize: 14,
              lineHeight: '22px',
              letterSpacing: '-0.15px',
              color: 'var(--text)',
              padding: '6px 12px',
              border: '1px solid var(--border-strong)',
              borderRadius: 6,
              background: 'var(--background-weak)',
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>
      </Modal>

      {/* Direct-publish: draft → KB folder picker */}
      <PublishArticleModal
        open={publishDraftOpen}
        onClose={() => setPublishDraftOpen(false)}
        articleTitle={selected?.title}
        defaultFolderId={selected?.targetProjectId}
        onPublish={handleConfirmPublishDraft}
      />

      {/* GA batch-create: pick one destination KB for all selected suggestions */}
      <PublishArticleModal
        open={batchPublishOpen}
        onClose={() => setBatchPublishOpen(false)}
        onPublish={handleBatchCreate}
      />

      {/* Direct-publish: edit → simple confirm */}
      <Modal
        open={publishEditOpen}
        onClose={() => setPublishEditOpen(false)}
        title="Publish changes?"
        size="sm"
        footer={
          <>
            <ModalButton variant="secondary" onClick={() => setPublishEditOpen(false)}>
              Cancel
            </ModalButton>
            <ModalButton variant="primary" onClick={handleConfirmPublishEdit}>
              Publish
            </ModalButton>
          </>
        }
      >
        <p style={{ margin: 0, fontFamily: SFT, fontSize: 14, lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--text)' }}>
          Apply the suggested changes to <strong>{selected?.topic}</strong>? The article will be updated and visible to everyone in the organization.
        </p>
      </Modal>
    </div>
  );
}
