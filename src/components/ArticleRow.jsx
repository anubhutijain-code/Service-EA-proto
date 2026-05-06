import Avatar from './ui/Avatar';
import { StatusChip } from '../ui';
import GoogleDriveIcon from './ui/GoogleDriveIcon';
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
  'Synced':      'warning',
};

// ─── Icons ────────────────────────────────────────────────────────────────────

function BookIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="var(--text-disabled)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 2.5c1.5-.5 3-.5 6 1v10c-3-1.5-4.5-1.5-6-1V2.5zM14 2.5c-1.5-.5-3-.5-6 1v10c3-1.5 4.5-1.5 6-1V2.5z"/>
    </svg>
  );
}

function SourceChip({ source }) {
  if (!source || source === 'internal') {
    return (
      <span style={{ fontSize: 11, color: 'var(--text-disabled)', fontFamily: SFT, ...LIGA }}>Internal</span>
    );
  }
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '1px 6px', borderRadius: 4,
      background: '#E8F0FF', fontSize: 11, fontWeight: 500, color: '#0066da', fontFamily: SFT,
      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 110,
      ...LIGA,
    }}>
      <GoogleDriveIcon size={11} />
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{source}</span>
    </span>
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
      className="flex items-stretch w-full bg-background-weak"
      style={{ height: 44, borderBottom: '1px solid var(--border)' }}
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
    </div>
  );
}

// ─── Loaded row ───────────────────────────────────────────────────────────────

function LoadedRow({ article, index, onClick }) {
  const sentiment = STATUS_SENTIMENT[article.status] ?? 'neutral';
  return (
    <div
      role="row"
      onClick={onClick}
      className="group flex items-stretch w-full bg-background-weak hover:bg-background-medium transition-colors"
      style={{ height: 44, borderBottom: '1px solid var(--border)', cursor: onClick ? 'pointer' : 'default' }}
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
    </div>
  );
}

// ─── ArticleRow ───────────────────────────────────────────────────────────────

export default function ArticleRow({ article, loading, index, onClick }) {
  if (loading) return <LoadingRow />;
  return <LoadedRow article={article} index={index} onClick={onClick} />;
}
