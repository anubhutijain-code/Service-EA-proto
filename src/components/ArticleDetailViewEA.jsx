// ─── ArticleDetailViewEA — EA / GA article detail page ──────────────────────
//
// Renders a Sol-style article detail page for the EA / GA versions of the
// Service prototype. The Vision detail view is preserved in ArticleDetailView.

import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import Avatar from './ui/Avatar';
import Pill from './Pill';
import GoogleDriveIcon from './ui/GoogleDriveIcon';
import SubtleIconButton from '../ui/primitives/subtle_icon_button/subtle_icon_button';
import { StatusChip, Button } from '../ui';
import ContentBlocks from './kb/ContentBlocks';
import { KB_ARTICLES, KB_PROJECTS, formatDate } from '../data/knowledgeBase';
import { SUGGESTIONS } from '../data/suggestions';
import styles from './article_detail_view_ea.module.scss';
import { cx } from '../ui/util/cx';

// ─── Icons (inline SVGs, mirror sol icon shapes) ─────────────────────────────

function DocumentIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M3.5 1.5h6L12.5 4.5v9a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Zm5.5 1H3.5v11h8V5H10a1 1 0 0 1-1-1V2.5Zm1 .25V4h1.25L10 2.75Z" />
    </svg>
  );
}

function PortfolioMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <path d="M2 3a1 1 0 0 1 1-1h2.6l.7.8a1 1 0 0 0 .8.4H9a1 1 0 0 1 1 1v4.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3Z" />
    </svg>
  );
}

function ChevronRightMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

function BuildingFillMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <path d="M2 2h5v8H2zM7 4h3v6H7z" />
      <rect x="3" y="3" width="1" height="1" fill="var(--color-background-weak)" />
      <rect x="5" y="3" width="1" height="1" fill="var(--color-background-weak)" />
      <rect x="3" y="5" width="1" height="1" fill="var(--color-background-weak)" />
      <rect x="5" y="5" width="1" height="1" fill="var(--color-background-weak)" />
      <rect x="3" y="7" width="1" height="1" fill="var(--color-background-weak)" />
      <rect x="5" y="7" width="1" height="1" fill="var(--color-background-weak)" />
      <rect x="8" y="5" width="1" height="1" fill="var(--color-background-weak)" />
      <rect x="8" y="7" width="1" height="1" fill="var(--color-background-weak)" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
      <circle cx="3.5" cy="8" r="1.3" />
      <circle cx="8" cy="8" r="1.3" />
      <circle cx="12.5" cy="8" r="1.3" />
    </svg>
  );
}

function PlusMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M6 2v8M2 6h8" />
    </svg>
  );
}

function UndoMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4H1.5V1.5" />
      <path d="M2 6.5a4 4 0 1 0 1.2-3.4L1.5 4" />
    </svg>
  );
}

function RedoMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 4h2.5V1.5" />
      <path d="M10 6.5a4 4 0 1 1-1.2-3.4L10.5 4" />
    </svg>
  );
}

function ArrowDownMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 4.5 6 7.5l3-3" />
    </svg>
  );
}

function BoldMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <text x="6" y="9" textAnchor="middle" fontFamily="SF Pro Text, sans-serif" fontWeight="800" fontSize="9">B</text>
    </svg>
  );
}

function ItalicMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <text x="6" y="9" textAnchor="middle" fontFamily="SF Pro Text, sans-serif" fontStyle="italic" fontWeight="600" fontSize="9">I</text>
    </svg>
  );
}

function UnderlineMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <text x="6" y="8" textAnchor="middle" fontFamily="SF Pro Text, sans-serif" fontWeight="500" fontSize="9">U</text>
      <path d="M2.5 10.5h7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function HighlighterMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8 7 4l2 2-4 4-2 .5L3 8Z" />
      <path d="M7 4 9.5 1.5l1 1L8 5" />
    </svg>
  );
}

function StrikethroughMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <text x="6" y="9" textAnchor="middle" fontFamily="SF Pro Text, sans-serif" fontWeight="500" fontSize="9">S</text>
      <path d="M2 6.2h8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function CodeMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 3.5 1.5 6 4 8.5M8 3.5 10.5 6 8 8.5" />
    </svg>
  );
}

function BulletedListMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <circle cx="2.2" cy="3.5" r="0.9" />
      <circle cx="2.2" cy="6" r="0.9" />
      <circle cx="2.2" cy="8.5" r="0.9" />
      <path d="M4.4 3.5h6M4.4 6h6M4.4 8.5h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function NumberedListMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <text x="0.5" y="4.5" fontFamily="SF Pro Text, sans-serif" fontWeight="500" fontSize="3.5">1</text>
      <text x="0.5" y="7" fontFamily="SF Pro Text, sans-serif" fontWeight="500" fontSize="3.5">2</text>
      <text x="0.5" y="9.5" fontFamily="SF Pro Text, sans-serif" fontWeight="500" fontSize="3.5">3</text>
      <path d="M4.4 3.5h6M4.4 6h6M4.4 8.5h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function LinkMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 7a2.2 2.2 0 0 0 3.1 0l1.5-1.5a2.2 2.2 0 0 0-3.1-3.1l-.8.8" />
      <path d="M7 5a2.2 2.2 0 0 0-3.1 0L2.4 6.5a2.2 2.2 0 0 0 3.1 3.1l.8-.8" />
    </svg>
  );
}

function AtMentionMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6" cy="6" r="2" />
      <path d="M8 6c0 1.4.7 2.2 1.6 2.2 1.1 0 1.9-.9 1.9-2.7a5 5 0 1 0-2.2 4.4" />
    </svg>
  );
}

function LockFillMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <rect x="2.5" y="5.5" width="7" height="5.5" rx="1" />
      <path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function SyncIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8a5 5 0 0 1 8.5-3.5L13 6" />
      <path d="M13 3v3h-3" />
      <path d="M13 8a5 5 0 0 1-8.5 3.5L3 10" />
      <path d="M3 13v-3h3" />
    </svg>
  );
}

function SideRailIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <rect x="2" y="3" width="12" height="10" rx="1.5" />
      <path d="M10 3v10" />
    </svg>
  );
}

function CaretDownMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <path d="M3 4.5h6L6 8.5z" />
    </svg>
  );
}

// ─── Source icons (mirror SourceChip locals) ─────────────────────────────────

function ConfluenceIcon({ size = 16 }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-label="Confluence" style={{ flexShrink: 0 }}>
      <path d="M1.3 11.6c-.2.3-.5.8-.7 1.1-.2.4 0 .8.4 1l2.6 1.5c.4.2.9.1 1.1-.3.2-.3.4-.7.7-1.1 1.8-2.7 3.8-2.4 5.7-.3l2.5 1.5c.4.2.9.1 1.1-.3l1.4-2.5c.2-.4.1-.9-.3-1.1l-2.6-1.5C9.6 8.1 5.2 7.3 1.3 11.6z" fill="#0065FF" opacity=".85" />
      <path d="M14.7 4.4c.2-.3.5-.8.7-1.1.2-.4 0-.8-.4-1L12.4.8c-.4-.2-.9-.1-1.1.3-.2.3-.4.7-.7 1.1C8.8 4.9 6.8 4.6 4.9 2.5L2.4 1C2 .8 1.5.9 1.3 1.3L-.1 3.8c-.2.4-.1.9.3 1.1l2.6 1.5C6.4 7.9 10.8 8.7 14.7 4.4z" fill="#2684FF" opacity=".85" />
    </svg>
  );
}

function SlabIcon({ size = 16 }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-label="Slab" style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="14" height="14" rx="3" fill="#7C3AED" />
      <path d="M5 11.5V4.5h3.5a2 2 0 0 1 0 4H5m0 3h4a2 2 0 0 0 0-4H5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function NotionIcon({ size = 16 }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-label="Notion" style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="14" height="14" rx="3" fill="var(--color-text)" />
      <path d="M5 4h4.5L12 6.5V12H5V4z" fill="white" stroke="none" />
      <path d="M9.5 4v2.5H12" stroke="var(--color-text)" strokeWidth="0.8" fill="none" />
      <path d="M6.5 7.5h3M6.5 9.5h3" stroke="var(--color-text-disabled)" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  );
}

function getSourceIcon(source, size = 16) {
  if (!source) return null;
  if (source === 'confluence') return <ConfluenceIcon size={size} />;
  if (source === 'slab') return <SlabIcon size={size} />;
  if (source === 'notion') return <NotionIcon size={size} />;
  return <GoogleDriveIcon size={size} />;
}

function getSourceLabel(source) {
  if (source === 'confluence') return 'Confluence';
  if (source === 'slab') return 'Slab';
  if (source === 'notion') return 'Notion';
  return 'Google Drive';
}

// ─── Category color map ─────────────────────────────────────────────────────

const CATEGORY_COLORS = {
  Hardware:           { bg: 'var(--color-warning-background)',  color: 'var(--color-warning-text)' },
  Network:            { bg: 'var(--color-primary-background)',  color: 'var(--color-primary-text-weak)' },
  'Account Access':   { bg: 'var(--color-primary-background)',  color: 'var(--color-primary-text-weak)' },
  Policy:             { bg: 'var(--color-background-strong)',   color: 'var(--color-text)' },
  Benefits:           { bg: 'var(--color-success-background)',  color: 'var(--color-success-text)' },
  Leave:              { bg: 'var(--color-warning-background)',  color: 'var(--color-warning-text)' },
  Performance:        { bg: 'var(--color-danger-background)',   color: 'var(--color-danger-text)' },
  Finance:            { bg: 'var(--color-primary-background)',  color: 'var(--color-primary-text-weak)' },
  Deployment:         { bg: 'var(--color-success-background)',  color: 'var(--color-success-text)' },
  Database:           { bg: 'var(--color-primary-background)',  color: 'var(--color-primary-text-weak)' },
  Incidents:          { bg: 'var(--color-danger-background)',   color: 'var(--color-danger-text)' },
  Architecture:       { bg: 'var(--color-primary-background)',  color: 'var(--color-primary-text-weak)' },
  'Getting Started':  { bg: 'var(--color-success-background)',  color: 'var(--color-success-text)' },
  'Tools & Access':   { bg: 'var(--color-primary-background)',  color: 'var(--color-primary-text-weak)' },
  Culture:            { bg: 'var(--color-warning-background)',  color: 'var(--color-warning-text)' },
};

function CategoryPill({ category }) {
  if (!category) return <span style={{ color: 'var(--color-text-disabled)' }}>—</span>;
  const palette = CATEGORY_COLORS[category] ?? { bg: 'var(--color-background-medium)', color: 'var(--color-text-weak)' };
  return <Pill label={category} bg={palette.bg} color={palette.color} />;
}

// ─── Status → sentiment for StatusChip ──────────────────────────────────────

function statusSentiment(status) {
  if (status === 'Published' || status === 'Synced') return 'success';
  if (status === 'Draft' || status === 'Needs update') return 'warning';
  if (status === 'Archived') return 'neutral';
  if (status === 'Unpublished' || status === 'Outdated') return 'danger';
  return 'neutral';
}

// ─── Main component ─────────────────────────────────────────────────────────

export default function ArticleDetailViewEA({ role }) {
  const { projectId, articleId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const suggestionParam = searchParams.get('suggestion');

  const [sidePaneOpen, setSidePaneOpen] = useState(true);
  const [activeTab, setActiveTab] = useState(suggestionParam ? 'suggestion' : 'details');
  // Whether an AI edit suggestion for THIS article has been marked done.
  // Seeded from localStorage so it survives navigating away and back.
  const [suggestionDone, setSuggestionDone] = useState(() => {
    try {
      const done = JSON.parse(localStorage.getItem('kb_suggestions_updated') || '[]').map(String);
      return SUGGESTIONS.some(s =>
        s.actionType === 'edit' &&
        done.includes(String(s.id)) &&
        s.linkedArticle?.projectId === projectId &&
        s.linkedArticle?.articleId === articleId,
      );
    } catch {
      return false;
    }
  });
  const [statusMenuOpen, setStatusMenuOpen] = useState(false);
  const [customStatus, setCustomStatus] = useState(null);
  const statusWrapperRef = useRef(null);

  useEffect(() => {
    if (!statusMenuOpen) return undefined;
    function onMouseDown(e) {
      if (statusWrapperRef.current && !statusWrapperRef.current.contains(e.target)) {
        setStatusMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [statusMenuOpen]);

  // Lookup — static first, then localStorage fallback for user-created KBs.
  let article = KB_ARTICLES.find(a => a.id === articleId && a.projectId === projectId);
  let project = KB_PROJECTS.find(p => p.id === projectId);

  if (!article || !project) {
    try {
      const folders = JSON.parse(localStorage.getItem('kb_synced_folders') || '[]');
      const folder = folders.find(f => (f.projectId || f.id) === projectId);
      if (!project && folder) project = { id: folder.id, name: folder.name };
      if (!article && folder?.articles) article = folder.articles.find(a => a.id === articleId);
    } catch (err) {
      /* localStorage unavailable — ignore */
    }
  }

  if (!article && articleId === 'new') {
    article = {
      id: 'new',
      projectId,
      title: 'Untitled article',
      status: 'Draft',
      category: 'General',
      author: 'You',
      team: project?.team ?? '',
      content: [],
      updatedAt: new Date().toISOString().split('T')[0],
      source: 'internal',
    };
  }

  if (!article) {
    return (
      <div className={styles['ArticleDetailViewEA-notFound']}>
        <p>Article not found.</p>
        <button
          type="button"
          className={styles['ArticleDetailViewEA-notFoundLink']}
          onClick={() => navigate(projectId ? `/knowledge-base/${projectId}` : '/knowledge-base')}
        >
          Back to knowledge base
        </button>
      </div>
    );
  }

  const isInternal = !article.source || article.source === 'internal';
  const isAdmin = role === 'admin' || role === 'admin2';

  // Active KB-content suggestion for this article (arrived via ?suggestion=<id>).
  // Applying a suggestion means editing the article in place, so suggestion mode
  // forces the editor toolbar + editable body even for externally-synced articles.
  const activeSuggestion = suggestionParam
    ? SUGGESTIONS.find(s =>
        String(s.id) === String(suggestionParam) &&
        s.actionType === 'edit' &&
        s.linkedArticle?.projectId === projectId &&
        s.linkedArticle?.articleId === articleId,
      )
    : null;

  const toolbarState = activeSuggestion
    ? 'editor'
    : !isInternal ? 'external' : isAdmin ? 'editor' : 'readonly';
  const editable = toolbarState === 'editor';
  const showSuggestionTab = !!activeSuggestion;
  const currentTab = activeTab === 'suggestion' && !showSuggestionTab ? 'details' : activeTab;

  const sourceType = article.sourceType ?? (isInternal ? 'internal' : article.source);

  return (
    <div className={styles.ArticleDetailViewEA}>

      {/* ── Header ───────────────────────────────────────────────────── */}
      <div className={styles['ArticleDetailViewEA-header']}>
        <div className={styles['ArticleDetailViewEA-headerTop']}>
          <nav className={styles['ArticleDetailViewEA-breadcrumb']} aria-label="Breadcrumb">
            <button
              type="button"
              className={styles['ArticleDetailViewEA-breadcrumbLink']}
              onClick={() => navigate('/knowledge-base')}
            >
              All knowledge bases
            </button>
            <span className={styles['ArticleDetailViewEA-breadcrumbSeparator']}>
              <ChevronRightMiniIcon />
            </span>
            <button
              type="button"
              className={styles['ArticleDetailViewEA-breadcrumbLink']}
              onClick={() => navigate(`/knowledge-base/${projectId}`)}
              title={project?.name ?? 'Knowledge base'}
            >
              <PortfolioMiniIcon />
              {project?.name ?? 'Knowledge base'}
            </button>
          </nav>

          <div className={styles['ArticleDetailViewEA-headerRight']}>
            <button type="button" className={styles['ArticleDetailViewEA-visibilityChip']}>
              <BuildingFillMiniIcon />
              Visible to Asana Inc
            </button>
            <SubtleIconButton aria-label="More actions">
              <MoreIcon />
            </SubtleIconButton>
          </div>
        </div>

        <div className={styles['ArticleDetailViewEA-headerMain']}>
          <span className={styles['ArticleDetailViewEA-iconBox']}>
            <DocumentIcon />
          </span>
          <h1 className={styles['ArticleDetailViewEA-title']} title={article.title}>
            {article.title}
          </h1>
          {(() => {
            const displayStatus = customStatus
              ?? (article.status ? { label: article.status, sentiment: statusSentiment(article.status) } : null);
            const triggerSentiment = displayStatus?.sentiment ?? 'neutral';
            const triggerLabel = displayStatus?.label ?? 'Set status';
            return (
              <span ref={statusWrapperRef} className={styles['ArticleDetailViewEA-statusWrapper']}>
                <button
                  type="button"
                  className={styles['ArticleDetailViewEA-statusChipTrigger']}
                  aria-haspopup="menu"
                  aria-expanded={statusMenuOpen}
                  onClick={() => setStatusMenuOpen(v => !v)}
                >
                  <StatusChip sentiment={triggerSentiment} size="md">{triggerLabel}</StatusChip>
                </button>
                {statusMenuOpen && (
                  <div className={styles['ArticleDetailViewEA-statusMenu']} role="menu">
                    {STATUS_OPTIONS.map(option => {
                      const isActive = customStatus?.label === option.label;
                      return (
                        <button
                          key={option.label}
                          type="button"
                          role="menuitem"
                          className={cx(
                            styles['ArticleDetailViewEA-statusMenuItem'],
                            isActive && styles['ArticleDetailViewEA-statusMenuItem--isActive'],
                          )}
                          onClick={() => {
                            setCustomStatus(option);
                            setStatusMenuOpen(false);
                          }}
                        >
                          <StatusChip sentiment={option.sentiment} size="md">{option.label}</StatusChip>
                        </button>
                      );
                    })}
                    {customStatus && (
                      <>
                        <div className={styles['ArticleDetailViewEA-statusMenuDivider']} />
                        <button
                          type="button"
                          role="menuitem"
                          className={cx(
                            styles['ArticleDetailViewEA-statusMenuItem'],
                            styles['ArticleDetailViewEA-statusMenuClear'],
                          )}
                          onClick={() => {
                            setCustomStatus(null);
                            setStatusMenuOpen(false);
                          }}
                        >
                          Clear status
                        </button>
                      </>
                    )}
                  </div>
                )}
              </span>
            );
          })()}
        </div>
      </div>

      {/* ── Toolbar ──────────────────────────────────────────────────── */}
      <div
        className={cx(
          styles['ArticleDetailViewEA-toolbar'],
          styles[`ArticleDetailViewEA-toolbar--${toolbarState}`],
        )}
      >
        <div className={styles['ArticleDetailViewEA-toolbarLeft']}>
          {toolbarState === 'editor' && <EditorToolbarLeft />}
          {toolbarState === 'readonly' && (
            <span className={styles['ArticleDetailViewEA-readonlyText']}>
              <LockFillMiniIcon />
              Read-only. Only admins can edit this article.
            </span>
          )}
          {toolbarState === 'external' && (
            <span className={styles['ArticleDetailViewEA-externalText']}>
              {getSourceIcon(sourceType)}
              <span>
                This article is synced from{' '}
                <button
                  type="button"
                  className={styles['ArticleDetailViewEA-externalLink']}
                  onClick={() => { /* external link placeholder */ }}
                >
                  {article.title}
                </button>{' '}
                .
              </span>
            </span>
          )}
        </div>

        <div className={styles['ArticleDetailViewEA-toolbarRight']}>
          {toolbarState === 'external' && (
            <span className={styles['ArticleDetailViewEA-externalSync']}>Last synced 2 mins ago</span>
          )}
          {toolbarState === 'external' && (
            <SubtleIconButton aria-label="Refresh sync">
              <SyncIcon />
            </SubtleIconButton>
          )}
          <SubtleIconButton
            aria-label={sidePaneOpen ? 'Close side panel' : 'Open side panel'}
            isActive={sidePaneOpen}
            onClick={() => setSidePaneOpen(v => !v)}
          >
            <SideRailIcon />
          </SubtleIconButton>
        </div>
      </div>

      {/* ── Body + side pane ─────────────────────────────────────────── */}
      <div className={styles['ArticleDetailViewEA-bodyRow']}>
        <div className={styles['ArticleDetailViewEA-body']}>
          <div className={styles['ArticleDetailViewEA-bodyColumn']}>
            <h2
              className={styles['ArticleDetailViewEA-articleTitle']}
              contentEditable={editable}
              suppressContentEditableWarning
              style={editable ? { outline: 'none' } : undefined}
            >
              {article.title}
            </h2>

            <div
              contentEditable={editable}
              suppressContentEditableWarning
              style={editable ? { outline: 'none' } : undefined}
            >
              {article.body ? (
                <div style={{
                  whiteSpace: 'pre-wrap',
                  fontFamily: 'var(--font-family-sans)',
                  fontSize: 15,
                  lineHeight: '24px',
                  color: 'var(--color-text)',
                }}>
                  {article.body}
                </div>
              ) : article.content?.length > 0 ? (
                <ContentBlocks blocks={article.content} />
              ) : (
                <p className={styles['ArticleDetailViewEA-bodyPlaceholder']}>Type / for menu</p>
              )}
            </div>
          </div>
        </div>

        <aside
          className={cx(
            styles['ArticleDetailViewEA-sidePane'],
            sidePaneOpen && styles['ArticleDetailViewEA-sidePane--isOpen'],
          )}
          aria-hidden={!sidePaneOpen}
        >
          <div className={styles['ArticleDetailViewEA-sidePaneInner']}>
            <div className={styles['ArticleDetailViewEA-tabBar']}>
              {showSuggestionTab && (
                <button
                  type="button"
                  className={cx(
                    styles['ArticleDetailViewEA-tab'],
                    currentTab === 'suggestion' && styles['ArticleDetailViewEA-tab--isActive'],
                  )}
                  onClick={() => setActiveTab('suggestion')}
                  tabIndex={sidePaneOpen ? 0 : -1}
                >
                  Suggestion
                </button>
              )}
              <button
                type="button"
                className={cx(
                  styles['ArticleDetailViewEA-tab'],
                  currentTab === 'details' && styles['ArticleDetailViewEA-tab--isActive'],
                )}
                onClick={() => setActiveTab('details')}
                tabIndex={sidePaneOpen ? 0 : -1}
              >
                Details
              </button>
              <button
                type="button"
                className={cx(
                  styles['ArticleDetailViewEA-tab'],
                  currentTab === 'activity' && styles['ArticleDetailViewEA-tab--isActive'],
                )}
                onClick={() => setActiveTab('activity')}
                tabIndex={sidePaneOpen ? 0 : -1}
              >
                Activity
              </button>
            </div>

            {currentTab === 'suggestion' && showSuggestionTab && (
              <SuggestionPanel
                suggestion={activeSuggestion}
                done={suggestionDone}
                onViewList={() => navigate('/optimize-v2')}
                onMarkDone={() => {
                  resolveSuggestion('kb_suggestions_updated', activeSuggestion.id);
                  setSuggestionDone(true);
                }}
              />
            )}
            {currentTab === 'details' && <DetailsPanel article={article} />}
            {currentTab === 'activity' && <ActivityPanel article={article} suggestionApplied={suggestionDone} />}
          </div>
        </aside>
      </div>

    </div>
  );
}

// ─── Editor toolbar (formatting buttons) ─────────────────────────────────────

export function EditorToolbarLeft() {
  return (
    <>
      <SubtleIconButton aria-label="Insert block"><PlusMiniIcon /></SubtleIconButton>
      <span className={styles['ArticleDetailViewEA-toolbarDivider']} />
      <SubtleIconButton aria-label="Undo"><UndoMiniIcon /></SubtleIconButton>
      <SubtleIconButton aria-label="Redo"><RedoMiniIcon /></SubtleIconButton>
      <span className={styles['ArticleDetailViewEA-toolbarDivider']} />
      <button type="button" className={styles['ArticleDetailViewEA-paragraphDropdown']}>
        Paragraph
        <ArrowDownMiniIcon />
      </button>
      <span className={styles['ArticleDetailViewEA-toolbarDivider']} />
      <SubtleIconButton aria-label="Bold"><BoldMiniIcon /></SubtleIconButton>
      <SubtleIconButton aria-label="Italic"><ItalicMiniIcon /></SubtleIconButton>
      <SubtleIconButton aria-label="Underline"><UnderlineMiniIcon /></SubtleIconButton>
      <SubtleIconButton aria-label="Highlight"><HighlighterMiniIcon /></SubtleIconButton>
      <SubtleIconButton aria-label="Strikethrough"><StrikethroughMiniIcon /></SubtleIconButton>
      <SubtleIconButton aria-label="Code"><CodeMiniIcon /></SubtleIconButton>
      <span className={styles['ArticleDetailViewEA-toolbarDivider']} />
      <SubtleIconButton aria-label="Bulleted list"><BulletedListMiniIcon /></SubtleIconButton>
      <SubtleIconButton aria-label="Numbered list"><NumberedListMiniIcon /></SubtleIconButton>
      <SubtleIconButton aria-label="Link"><LinkMiniIcon /></SubtleIconButton>
      <SubtleIconButton aria-label="Mention"><AtMentionMiniIcon /></SubtleIconButton>
    </>
  );
}

// ─── Suggestion panel (KB-content suggestion shown alongside its article) ─────

const SUGGESTION_MONO = '"SF Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

// Mark a suggestion done so SuggestionsEAView drops it from Needs review on return.
function resolveSuggestion(key, id) {
  try {
    const ids = JSON.parse(localStorage.getItem(key) || '[]');
    if (!ids.includes(id)) {
      ids.push(id);
      localStorage.setItem(key, JSON.stringify(ids));
    }
  } catch {
    /* localStorage unavailable — ignore */
  }
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M8 1.2l1.05 3.05a3 3 0 0 0 1.9 1.9L14 7.2l-3.05 1.05a3 3 0 0 0-1.9 1.9L8 13.2l-1.05-3.05a3 3 0 0 0-1.9-1.9L2 7.2l3.05-1.05a3 3 0 0 0 1.9-1.9L8 1.2Z" />
      <path d="M12.8 11.1l.45 1.3 1.3.45-1.3.45-.45 1.3-.45-1.3-1.3-.45 1.3-.45.45-1.3Z" />
    </svg>
  );
}

function SuggestionTicketIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 5.5A1.5 1.5 0 0 1 2.5 4h11A1.5 1.5 0 0 1 15 5.5v1a1.5 1.5 0 0 0 0 3V11.5A1.5 1.5 0 0 1 13.5 13h-11A1.5 1.5 0 0 1 1 11.5v-1a1.5 1.5 0 0 0 0-3v-1Z" />
    </svg>
  );
}

function SuggestionPanel({ suggestion, done, onViewList, onMarkDone }) {
  const preStyle = {
    margin: 0,
    fontFamily: SUGGESTION_MONO,
    fontSize: 13,
    lineHeight: '20px',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
  };

  return (
    <div className={styles['ArticleDetailViewEA-tabPanel']}>
      {/* AI-suggestion banner */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        padding: '12px 14px',
        background: 'var(--selected-background, var(--background-medium))',
        border: '1px solid var(--selected-border, var(--border))',
        borderRadius: 8,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 'var(--font-size-sm)', lineHeight: '20px', color: 'var(--text)' }}>
          <span style={{ color: 'var(--selected-text)', display: 'flex', marginTop: 1 }}><SparkleIcon /></span>
          <span>
            {done ? 'Article updated based on AI suggestion.' : 'This update was suggested by AI.'}{' '}
            <button
              type="button"
              onClick={onViewList}
              style={{
                border: 'none',
                background: 'transparent',
                padding: 0,
                margin: 0,
                cursor: 'pointer',
                color: 'var(--selected-text)',
                fontWeight: 500,
                fontSize: 'inherit',
                fontFamily: 'inherit',
                textDecoration: 'underline',
              }}
            >
              {done ? 'View more suggestions' : 'View in Suggestions'}
            </button>
          </span>
        </div>
        {!done && (
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant="secondary" size="sm" onClick={onMarkDone}>Mark as done</Button>
          </div>
        )}
      </div>

      {!done && (
        <>
          <section className={styles['ArticleDetailViewEA-section']}>
            <div className={styles['ArticleDetailViewEA-sectionHeader']}>Suggested update</div>
            <div className={styles['ArticleDetailViewEA-sectionBody']}>
              <p style={{ margin: '0 0 12px', fontSize: 'var(--font-size-sm)', lineHeight: '20px', color: 'var(--color-text-secondary, var(--text-weak))' }}>
                {suggestion.description}
              </p>

              <div style={{ border: '1px solid var(--color-border, var(--border))', borderRadius: 8, overflow: 'hidden' }}>
                {suggestion.originalContent && (
                  <div style={{ padding: '12px', borderBottom: '1px solid var(--color-border, var(--border))' }}>
                    <p style={{ margin: '0 0 6px', fontSize: 11, fontWeight: 500, letterSpacing: '0.2px', color: 'var(--color-error-text, #c0392b)' }}>
                      Current
                    </p>
                    <pre style={{
                      ...preStyle,
                      color: 'var(--text-disabled)',
                      textDecoration: 'line-through',
                      textDecorationColor: 'var(--color-error-text, #c0392b)',
                    }}>
                      {suggestion.originalContent}
                    </pre>
                  </div>
                )}
                <div style={{ padding: '12px' }}>
                  <p style={{ margin: '0 0 6px', fontSize: 11, fontWeight: 500, letterSpacing: '0.2px', color: 'var(--color-success-text)' }}>
                    Suggested update
                  </p>
                  <pre style={{ ...preStyle, color: 'var(--text-weak)' }}>
                    {suggestion.suggestedContent}
                  </pre>
                </div>
              </div>
            </div>
          </section>

          <section className={styles['ArticleDetailViewEA-section']}>
            <div className={styles['ArticleDetailViewEA-sectionHeader']}>Source tickets</div>
            <div className={styles['ArticleDetailViewEA-sectionBody']}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {suggestion.tickets.map(t => (
                  <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-text)', fontSize: 'var(--font-size-sm)' }}>
                    <span style={{ color: 'var(--color-icon)', display: 'flex' }}><SuggestionTicketIcon /></span>
                    {t.id}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

// ─── Details panel (Properties + Tickets) ────────────────────────────────────

function DetailsPanel({ article }) {
  const navigate = useNavigate();
  const properties = [
    { label: 'Created on',      render: () => 'Today' },
    { label: 'Last updated',    render: () => (article.updatedAt ? formatDate(article.updatedAt) : '2 mins ago') },
    { label: 'Category',        render: () => <CategoryPill category={article.category} /> },
    { label: 'Created by',      render: () => article.author ?? '—' },
    { label: 'Resolution rate', render: () => <span style={{ color: 'var(--color-text-weak)' }}>N/A</span> },
    { label: 'Used by',         render: () => <span style={{ color: 'var(--color-text-weak)' }}>N/A</span> },
    { label: 'Views',           render: () => <span style={{ color: 'var(--color-text-weak)' }}>0</span> },
  ];

  return (
    <div className={styles['ArticleDetailViewEA-tabPanel']}>
      {article.fromSuggestion && (
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: 8,
          padding: '12px 14px', borderRadius: 8,
          background: 'var(--color-primary-background, #eef0ff)',
          color: 'var(--color-text)', fontSize: 'var(--font-size-sm)', lineHeight: '18px',
        }}>
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: 1, color: 'var(--color-primary-text-weak)' }}>
            <path d="M2.5 3.5h11v7h-7l-3 2.5v-2.5h-1v-7Z" />
          </svg>
          <span>
            Content suggested based on AI resolution history.{' '}
            <button
              type="button"
              onClick={() => navigate('/optimize-v2')}
              className={styles['ArticleDetailViewEA-externalLink']}
            >
              View more suggestions
            </button>
          </span>
        </div>
      )}

      {article.sourceTickets?.length > 0 && (
        <section className={styles['ArticleDetailViewEA-section']}>
          <button type="button" className={styles['ArticleDetailViewEA-sectionHeader']}>
            <CaretDownMiniIcon />
            Source tickets
          </button>
          <div className={styles['ArticleDetailViewEA-sectionBody']}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {article.sourceTickets.map(t => (
                <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-text)', fontSize: 'var(--font-size-sm)' }}>
                  <span style={{ color: 'var(--color-icon)', display: 'flex' }}>
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M1 5.5A1.5 1.5 0 0 1 2.5 4h11A1.5 1.5 0 0 1 15 5.5v1a1.5 1.5 0 0 0 0 3V11.5A1.5 1.5 0 0 1 13.5 13h-11A1.5 1.5 0 0 1 1 11.5v-1a1.5 1.5 0 0 0 0-3v-1Z" />
                    </svg>
                  </span>
                  {t.id}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={styles['ArticleDetailViewEA-section']}>
        <button type="button" className={styles['ArticleDetailViewEA-sectionHeader']}>
          <CaretDownMiniIcon />
          Properties
        </button>
        <div className={styles['ArticleDetailViewEA-sectionBody']}>
          <div className={styles['ArticleDetailViewEA-propertyTable']}>
            {properties.map(({ label, render }) => (
              <div key={label} className={styles['ArticleDetailViewEA-propertyRow']}>
                <div className={styles['ArticleDetailViewEA-propertyLabel']}>{label}</div>
                <div className={styles['ArticleDetailViewEA-propertyDivider']} />
                <div className={styles['ArticleDetailViewEA-propertyValue']}>{render()}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles['ArticleDetailViewEA-section']}>
        <button type="button" className={styles['ArticleDetailViewEA-sectionHeader']}>
          <CaretDownMiniIcon />
          Tickets
        </button>
        <div className={styles['ArticleDetailViewEA-sectionPlaceholder']}>
          Tickets this article helps to solve or fail to solve will show up here.
        </div>
      </section>
    </div>
  );
}

// ─── Activity panel (fake feed) ──────────────────────────────────────────────

function ActivityPanel({ article, suggestionApplied }) {
  const entries = [
    { name: article.author ?? 'Chris Lawson', text: 'created this article', time: '2 days ago' },
    { name: 'Sarah Lin', text: 'edited the title', time: 'yesterday' },
    { name: article.author ?? 'Chris Lawson', text: `changed status to ${article.status ?? 'Draft'}`, time: 'today' },
  ];
  if (suggestionApplied) {
    entries.push({ name: 'Chris Lawson', text: 'approved an AI suggestion and updated this article', time: 'just now' });
  }

  return (
    <div className={styles['ArticleDetailViewEA-tabPanel']}>
      <div className={styles['ArticleDetailViewEA-activityList']}>
        {entries.map((entry, i) => (
          <div key={i} className={styles['ArticleDetailViewEA-activityItem']}>
            <Avatar name={entry.name} size={24} />
            <div className={styles['ArticleDetailViewEA-activityBody']}>
              <span className={styles['ArticleDetailViewEA-activityText']}>
                <strong style={{ fontWeight: 'var(--font-weight-medium)' }}>{entry.name}</strong> {entry.text}
              </span>
              <span className={styles['ArticleDetailViewEA-activityTime']}>{entry.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Status options ──────────────────────────────────────────────────────────

const STATUS_OPTIONS = [
  { label: 'Synced',       sentiment: 'success' },
  { label: 'Needs update', sentiment: 'warning' },
  { label: 'Outdated',     sentiment: 'danger'  },
];

