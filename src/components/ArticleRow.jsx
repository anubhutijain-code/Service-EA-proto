import { useState, useRef, useEffect } from 'react';
import Avatar from './ui/Avatar';
import { StatusChip } from '../ui';
import SourceChip from './ui/SourceChip';
import { formatRelativeTime } from '../data/knowledgeBase';
import { SFT, LIGA } from '../constants/typography';

// ─── Shared styles ────────────────────────────────────────────────────────────
const typoCell = { fontFamily: SFT, fontSize: '14px', fontWeight: 400, lineHeight: '20px', color: 'var(--text)', ...LIGA };
const typoMeta = { fontFamily: SFT, fontSize: '12px', fontWeight: 400, lineHeight: '18px', color: 'var(--text-weak)', ...LIGA };
const CELL = 'px-2 flex items-center';

const STATUS_SENTIMENT = {
  'Published':   'success',
  'Draft':       'warning',
  'Archived':    'neutral',
  'Unpublished': 'danger',
  'Synced':      'success',
};

// ─── Icons ────────────────────────────────────────────────────────────────────

function BookIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="var(--text-disabled)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 2.5c1.5-.5 3-.5 6 1v10c-3-1.5-4.5-1.5-6-1V2.5zM14 2.5c-1.5-.5-3-.5-6 1v10c3-1.5 4.5-1.5 6-1V2.5z"/>
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M9.49902 7.998C9.49902 8.39583 9.34099 8.77736 9.05968 9.05866C8.77838 9.33997 8.39685 9.498 7.99902 9.498C7.6012 9.498 7.21967 9.33997 6.93836 9.05866C6.65706 8.77736 6.49902 8.39583 6.49902 7.998C6.49902 7.60018 6.65706 7.21865 6.93836 6.93734C7.21967 6.65604 7.6012 6.498 7.99902 6.498C8.39685 6.498 8.77838 6.65604 9.05968 6.93734C9.34099 7.21865 9.49902 7.60018 9.49902 7.998ZM14.499 6.498C14.1012 6.498 13.7197 6.65604 13.4384 6.93734C13.1571 7.21865 12.999 7.60018 12.999 7.998C12.999 8.39583 13.1571 8.77736 13.4384 9.05866C13.7197 9.33997 14.1012 9.498 14.499 9.498C14.8968 9.498 15.2784 9.33997 15.5597 9.05866C15.841 8.77736 15.999 8.39583 15.999 7.998C15.999 7.60018 15.841 7.21865 15.5597 6.93734C15.2784 6.65604 14.8968 6.498 14.499 6.498ZM1.49902 9.498C1.89685 9.498 2.27838 9.33997 2.55968 9.05866C2.84099 8.77736 2.99902 8.39583 2.99902 7.998C2.99902 7.60018 2.84099 7.21865 2.55968 6.93734C2.27838 6.65604 1.89685 6.498 1.49902 6.498C1.1012 6.498 0.719668 6.65604 0.438363 6.93734C0.157059 7.21865 -0.000976562 7.60018 -0.000976562 7.998C-0.000976562 8.39583 0.157059 8.77736 0.438363 9.05866C0.719668 9.33997 1.1012 9.498 1.49902 9.498Z"/>
    </svg>
  );
}

// ─── Shimmer bar ──────────────────────────────────────────────────────────────

const shimmerKeyframes = `
@keyframes articleRowShimmer {
  from { background-position: -200px 0; }
  to   { background-position: calc(200px + 100%) 0; }
}
`;

function ShimmerBar({ width, height = 14, borderRadius = 4 }) {
  return (
    <div style={{
      width, height, borderRadius,
      background: 'linear-gradient(90deg, var(--background-medium) 25%, var(--border) 50%, var(--background-medium) 75%)',
      backgroundSize: '400px 100%',
      animation: 'articleRowShimmer 1.5s infinite',
    }} />
  );
}

function ShimmerSquircle({ size = 24 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: 4, flexShrink: 0,
      background: 'linear-gradient(90deg, var(--background-medium) 25%, var(--border) 50%, var(--background-medium) 75%)',
      backgroundSize: '400px 100%',
      animation: 'articleRowShimmer 1.5s infinite',
    }} />
  );
}

// ─── Loading row ──────────────────────────────────────────────────────────────

function LoadingRow() {
  return (
    <div
      className="relative flex items-stretch w-full bg-background-weak after:content-[''] after:absolute after:left-4 after:right-4 after:bottom-0 after:h-px after:bg-[var(--border)]"
      style={{ height: 44 }}
    >
      <style>{shimmerKeyframes}</style>
      <div className={`${CELL} w-[44px] shrink-0 justify-center`} />
      <div className={`${CELL} flex-1 min-w-0 gap-2`}>
        <ShimmerSquircle size={24} />
        <ShimmerBar width="80%" height={14} />
      </div>
      <div className={`${CELL} w-[120px] shrink-0`}>
        <ShimmerBar width={56} height={14} />
      </div>
      <div className={`${CELL} w-[120px] shrink-0`}>
        <ShimmerBar width={72} height={14} />
      </div>
      <div className={`${CELL} w-[130px] shrink-0`}>
        <ShimmerBar width={48} height={14} />
      </div>
      <div className={`${CELL} w-[150px] shrink-0`}>
        <ShimmerBar width={80} height={14} />
      </div>
      <div className={`${CELL} w-[130px] shrink-0`}>
        <ShimmerBar width={72} height={14} />
      </div>
      <div className="w-[48px] shrink-0" />
    </div>
  );
}

// ─── Flyout menu ──────────────────────────────────────────────────────────────

function MoreMenuItem({ label, onClick, danger }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', width: '100%',
        height: 32, padding: '0 12px',
        border: 'none', background: 'transparent', cursor: 'pointer',
        fontFamily: SFT, fontSize: 13, fontWeight: 400,
        color: danger ? 'var(--danger-text)' : 'var(--text)',
        textAlign: 'left',
        ...LIGA,
      }}
      onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
    >
      {label}
    </button>
  );
}

// ─── Loaded row ───────────────────────────────────────────────────────────────

function LoadedRow({ article, index, onClick, onCopyLink, onDelete, onRefresh }) {
  const sentiment = STATUS_SENTIMENT[article.status] ?? 'neutral';
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    function handleDocClick(e) {
      if (!menuRef.current?.contains(e.target)) setMenuOpen(false);
    }
    document.addEventListener('mousedown', handleDocClick);
    return () => document.removeEventListener('mousedown', handleDocClick);
  }, [menuOpen]);

  const isExternal = !!article.source && article.source !== 'internal';
  const showMenu = !!(onCopyLink || onDelete || (isExternal && onRefresh));

  return (
    <div
      role="row"
      onClick={menuOpen ? undefined : onClick}
      className="group relative flex items-stretch w-full bg-background-weak hover:bg-background-medium transition-colors after:content-[''] after:absolute after:left-4 after:right-4 after:bottom-0 after:h-px after:bg-[var(--border)]"
      style={{ height: 44, cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className={`${CELL} w-[44px] shrink-0 justify-center`} style={{ ...typoMeta, fontSize: 11 }}>
        {index + 1}
      </div>
      <div className={`${CELL} flex-1 min-w-0 gap-2`}>
        <BookIcon />
        <span className="truncate" style={typoCell}>{article.title}</span>
      </div>
      <div className={`${CELL} w-[120px] shrink-0`}>
        <StatusChip sentiment={sentiment} size="sm">{article.status}</StatusChip>
      </div>
      <div className={`${CELL} w-[120px] shrink-0`}>
        <SourceChip source={article.source} />
      </div>
      <div className={`${CELL} w-[130px] shrink-0`} style={typoMeta}>
        {article.ticketsResolved ?? 0}
      </div>
      <div className={`${CELL} w-[150px] shrink-0 gap-2`} style={typoCell}>
        <Avatar name={article.createdBy ?? article.author} size={22} />
        <span className="truncate max-w-[100px]">{article.createdBy ?? article.author}</span>
      </div>
      <div className={`${CELL} w-[130px] shrink-0`} style={typoMeta}>
        {article.updatedAt ? formatRelativeTime(article.updatedAt) : '—'}
      </div>
      <div
        ref={menuRef}
        className="w-[48px] shrink-0 flex items-center justify-end"
        style={{ position: 'relative', paddingRight: 20 }}
      >
        {showMenu && (
          <button
            type="button"
            aria-label="More options"
            onClick={(e) => { e.stopPropagation(); setMenuOpen(v => !v); }}
            className={menuOpen ? '' : 'opacity-0 group-hover:opacity-100 focus:opacity-100'}
            style={{
              width: 28, height: 28,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: menuOpen ? 'var(--background-strong)' : 'transparent',
              border: 'none', cursor: 'pointer', borderRadius: 6,
              color: 'var(--text-weak)', padding: 0,
              transition: 'background 0.1s, opacity 0.1s',
            }}
            onMouseEnter={e => { if (!menuOpen) e.currentTarget.style.background = 'var(--background-strong)'; }}
            onMouseLeave={e => { if (!menuOpen) e.currentTarget.style.background = 'transparent'; }}
          >
            <MoreIcon />
          </button>
        )}
        {menuOpen && (
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: 'absolute', right: 20, top: 36, zIndex: 30,
              minWidth: 160, padding: '4px 0',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 8, boxShadow: 'var(--elevation-md)',
            }}
          >
            {onCopyLink && (
              <MoreMenuItem
                label="Copy link"
                onClick={() => { setMenuOpen(false); onCopyLink(article); }}
              />
            )}
            {isExternal && onRefresh && (
              <MoreMenuItem
                label="Refresh sync"
                onClick={() => { setMenuOpen(false); onRefresh(article); }}
              />
            )}
            {onDelete && (
              <MoreMenuItem
                label="Delete"
                danger
                onClick={() => { setMenuOpen(false); onDelete(article); }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ArticleRow ───────────────────────────────────────────────────────────────

export default function ArticleRow({ article, loading, index, onClick, onCopyLink, onDelete, onRefresh }) {
  if (loading) return <LoadingRow />;
  return (
    <LoadedRow
      article={article}
      index={index}
      onClick={onClick}
      onCopyLink={onCopyLink}
      onDelete={onDelete}
      onRefresh={onRefresh}
    />
  );
}
