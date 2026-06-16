// ─── SuggestionDraftView — full-screen draft-article editor (EA) ─────────────
//
// Reached from the EA Suggestions pane via "Create article" on a draft-type
// suggestion (route: /suggestions/:suggestionId/draft). Renders a full-screen
// editor layered above the app shell: breadcrumb back to Suggestions, editable
// title + body (seeded from the suggestion), a decorative formatting toolbar,
// a Details/Activity side pane, and a "Publish article" action that opens the
// publish modal. Publishing creates a real KB article and lands the user on it.

import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import SubtleIconButton from '../ui/primitives/subtle_icon_button/subtle_icon_button';
import { Button } from '../ui';
import Modal, { ModalButton } from './ui/Modal';
import { EditorToolbarLeft } from './ArticleDetailViewEA';
import { SUGGESTIONS } from '../data/suggestions';
import { KB_PROJECTS } from '../data/knowledgeBase';
import styles from './article_detail_view_ea.module.scss';

const SFT = '"SF Pro Text", -apple-system, BlinkMacSystemFont, sans-serif';

// ─── Icons ───────────────────────────────────────────────────────────────────

function PencilMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor"
      strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8.5 1.5 10.5 3.5 4 10H2V8L8.5 1.5Z" />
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

function CaretDownMiniIcon() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="currentColor" aria-hidden="true">
      <path d="M3 4.5h6L6 8.5z" />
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

function FolderMiniIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M1.5 4a1 1 0 0 1 1-1h3.2l1 1.2H13.5a1 1 0 0 1 1 1v6.3a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V4Z" />
    </svg>
  );
}

function TicketMiniIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 5.5A1.5 1.5 0 0 1 2.5 4h11A1.5 1.5 0 0 1 15 5.5v1a1.5 1.5 0 0 0 0 3V11.5A1.5 1.5 0 0 1 13.5 13h-11A1.5 1.5 0 0 1 1 11.5v-1a1.5 1.5 0 0 0 0-3v-1Z" />
    </svg>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

// Module-scope so id generation stays out of component render (purity rule).
function uid(prefix) {
  return `${prefix}-${Date.now()}`;
}

// ─── KB folder list (static + user-created) ──────────────────────────────────

function listKbFolders() {
  const folders = KB_PROJECTS.map(p => ({ id: p.id, name: p.name }));
  try {
    const synced = JSON.parse(localStorage.getItem('kb_synced_folders') || '[]');
    synced.forEach(f => {
      const id = f.projectId || f.id;
      if (!folders.some(existing => existing.id === id)) {
        folders.push({ id, name: f.name });
      }
    });
  } catch {
    /* localStorage unavailable — static list only */
  }
  return folders;
}

// ─── Publish modal ────────────────────────────────────────────────────────────

function PublishArticleModal({ open, onClose, articleTitle, defaultFolderId, onPublish }) {
  const folders = listKbFolders();
  const [selectedId, setSelectedId] = useState(defaultFolderId);
  const [creatingNew, setCreatingNew] = useState(false);
  const [newName, setNewName] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  // The trigger lives inside the modal's overflow:auto body, so the menu is
  // portaled to <body> with fixed coords anchored to the trigger's rect — keeps
  // it from being clipped by the body / hidden behind the footer.
  const triggerRef = useRef(null);
  const [menuRect, setMenuRect] = useState(null);

  function openMenu() {
    if (triggerRef.current) {
      const r = triggerRef.current.getBoundingClientRect();
      setMenuRect({ top: r.bottom + 4, left: r.left, width: r.width });
    }
    setMenuOpen(true);
  }

  const selectedFolder = folders.find(f => f.id === selectedId);
  const canPublish = creatingNew ? newName.trim().length > 0 : !!selectedFolder;

  function handlePublish() {
    if (!canPublish) return;
    if (creatingNew) onPublish({ id: uid('kb-new'), name: newName.trim(), isNew: true });
    else onPublish({ id: selectedFolder.id, name: selectedFolder.name, isNew: false });
  }

  const controlBase = {
    display: 'flex', alignItems: 'center', gap: 8,
    width: '100%', height: 40, padding: '0 12px',
    border: '1px solid var(--border-strong)', borderRadius: 8,
    background: 'var(--background-weak)', fontFamily: SFT, fontSize: 14,
    color: 'var(--text)', boxSizing: 'border-box',
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Publish ${articleTitle || 'article'}?`}
      size="sm"
      footer={
        <>
          <ModalButton variant="secondary" onClick={onClose}>Cancel</ModalButton>
          <ModalButton variant="primary" disabled={!canPublish} onClick={handlePublish}>Publish</ModalButton>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <label style={{ fontFamily: SFT, fontSize: 12, fontWeight: 500, color: 'var(--text-weak)' }}>
          Choose a knowledge base <span style={{ color: 'var(--danger-text)' }}>*</span>
        </label>

        {creatingNew ? (
          <div style={{ ...controlBase, color: 'var(--text-weak)' }}>
            <FolderMiniIcon />
            <input
              autoFocus
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder="New knowledge base name"
              style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', fontFamily: SFT, fontSize: 14, color: 'var(--text)' }}
            />
            <button
              type="button"
              onClick={() => { setCreatingNew(false); setNewName(''); }}
              style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-weak)', fontFamily: SFT, fontSize: 12 }}
            >
              Cancel
            </button>
          </div>
        ) : (
          <div style={{ position: 'relative' }}>
            <button ref={triggerRef} type="button" onClick={() => (menuOpen ? setMenuOpen(false) : openMenu())} style={{ ...controlBase, cursor: 'pointer', justifyContent: 'space-between' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text)' }}>
                <FolderMiniIcon />
                {selectedFolder ? selectedFolder.name : 'Select a knowledge base'}
              </span>
              <CaretDownMiniIcon />
            </button>
            {menuOpen && menuRect && createPortal(
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 1100 }} onClick={() => setMenuOpen(false)} />
                <div style={{
                  position: 'fixed', top: menuRect.top, left: menuRect.left, width: menuRect.width, zIndex: 1101,
                  background: 'var(--background-weak)', border: '1px solid var(--border)', borderRadius: 8,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.16)', padding: 4, maxHeight: 240, overflowY: 'auto',
                }}>
                  {folders.map(f => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => { setSelectedId(f.id); setMenuOpen(false); }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 8, width: '100%', height: 34,
                        padding: '0 8px', border: 'none', borderRadius: 6, cursor: 'pointer',
                        background: f.id === selectedId ? 'var(--background-medium)' : 'transparent',
                        fontFamily: SFT, fontSize: 14, color: 'var(--text)', textAlign: 'left',
                      }}
                      onMouseEnter={e => { if (f.id !== selectedId) e.currentTarget.style.background = 'var(--background-medium)'; }}
                      onMouseLeave={e => { if (f.id !== selectedId) e.currentTarget.style.background = 'transparent'; }}
                    >
                      <FolderMiniIcon />
                      {f.name}
                    </button>
                  ))}
                  <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />
                  <button
                    type="button"
                    onClick={() => { setCreatingNew(true); setMenuOpen(false); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8, width: '100%', height: 34,
                      padding: '0 8px', border: 'none', borderRadius: 6, cursor: 'pointer',
                      background: 'transparent', fontFamily: SFT, fontSize: 14, color: 'var(--text)', textAlign: 'left',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--background-medium)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                  >
                    <span style={{ display: 'inline-flex', width: 14, justifyContent: 'center', color: 'var(--text-weak)' }}>+</span>
                    Create new folder
                  </button>
                </div>
              </>,
              document.body
            )}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--warning-text)', fontFamily: SFT, fontSize: 12 }}>
          <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
            <path d="M8 1.5 14.5 13H1.5L8 1.5Zm0 4v3.2M8 10.4v.1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          </svg>
          Everyone in the organization will be able to see the content
        </div>
      </div>
    </Modal>
  );
}

// ─── Persistence ───────────────────────────────────────────────────────────────

function persistPublishedArticle(article, folder) {
  let folders = [];
  try { folders = JSON.parse(localStorage.getItem('kb_synced_folders') || '[]'); } catch { folders = []; }

  let entry = folders.find(f => (f.projectId || f.id) === folder.id);
  if (!entry) {
    entry = {
      id: folder.id,
      projectId: folder.id,
      name: folder.name,
      articleCount: 0,
      sourceType: 'internal',
      sources: [],
      syncedAt: new Date().toISOString(),
      articles: [],
    };
    folders.push(entry);
  }
  if (!Array.isArray(entry.articles)) entry.articles = [];
  entry.articles.push(article);
  entry.articleCount = entry.articles.length;
  localStorage.setItem('kb_synced_folders', JSON.stringify(folders));

  try {
    const published = JSON.parse(localStorage.getItem('kb_suggestions_published') || '[]');
    if (!published.includes(article.suggestionId)) {
      published.push(article.suggestionId);
      localStorage.setItem('kb_suggestions_published', JSON.stringify(published));
    }
  } catch {
    /* ignore */
  }
}

// ─── Main view ──────────────────────────────────────────────────────────────

export default function SuggestionDraftView() {
  const { suggestionId } = useParams();
  const navigate = useNavigate();
  const suggestion = SUGGESTIONS.find(s => String(s.id) === String(suggestionId));

  const [title, setTitle] = useState(suggestion?.title ?? '');
  const [sidePaneOpen, setSidePaneOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('details');
  const [publishOpen, setPublishOpen] = useState(false);
  const bodyRef = useRef(null);

  // Only draft-type suggestions get the create-article flow.
  if (!suggestion || suggestion.actionType !== 'draft') {
    return <Navigate to="/optimize-v2" replace />;
  }

  function handlePublish(folder) {
    const articleId = uid('article');
    const article = {
      id: articleId,
      projectId: folder.id,
      title: title.trim() || 'Untitled article',
      body: bodyRef.current ? bodyRef.current.innerText : suggestion.suggestedContent,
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
    persistPublishedArticle(article, folder);
    setPublishOpen(false);
    navigate(`/knowledge-base/${folder.id}/${articleId}`);
  }

  return (
    <>
      <div className={styles.ArticleDetailViewEA}>

        {/* ── Header ── */}
        <div className={styles['ArticleDetailViewEA-header']}>
          <div className={styles['ArticleDetailViewEA-headerTop']}>
            <nav className={styles['ArticleDetailViewEA-breadcrumb']} aria-label="Breadcrumb">
              <button
                type="button"
                className={styles['ArticleDetailViewEA-breadcrumbLink']}
                onClick={() => navigate('/optimize-v2')}
              >
                Suggestions
              </button>
              <span className={styles['ArticleDetailViewEA-breadcrumbSeparator']}>
                <ChevronRightMiniIcon />
              </span>
              <span className={styles['ArticleDetailViewEA-breadcrumbLink']} title={title}>
                <PencilMiniIcon />
                {title || 'Untitled article'}
              </span>
            </nav>

            <div className={styles['ArticleDetailViewEA-headerRight']}>
              <Button variant="primary" size="sm" onClick={() => setPublishOpen(true)}>
                Publish article
              </Button>
            </div>
          </div>
        </div>

        {/* ── Toolbar (decorative) ── */}
        <div className={`${styles['ArticleDetailViewEA-toolbar']} ${styles['ArticleDetailViewEA-toolbar--editor']}`}>
          <div className={styles['ArticleDetailViewEA-toolbarLeft']}>
            <EditorToolbarLeft />
          </div>
          <div className={styles['ArticleDetailViewEA-toolbarRight']}>
            <SubtleIconButton
              aria-label={sidePaneOpen ? 'Close side panel' : 'Open side panel'}
              isActive={sidePaneOpen}
              onClick={() => setSidePaneOpen(v => !v)}
            >
              <SideRailIcon />
            </SubtleIconButton>
          </div>
        </div>

        {/* ── Body + side pane ── */}
        <div className={styles['ArticleDetailViewEA-bodyRow']}>
          <div className={styles['ArticleDetailViewEA-body']}>
            <div className={styles['ArticleDetailViewEA-bodyColumn']}>
              <h2
                className={styles['ArticleDetailViewEA-articleTitle']}
                contentEditable
                suppressContentEditableWarning
                onInput={e => setTitle(e.currentTarget.innerText)}
                style={{ outline: 'none' }}
              >
                {suggestion.title}
              </h2>
              <div
                ref={bodyRef}
                contentEditable
                suppressContentEditableWarning
                style={{
                  outline: 'none',
                  whiteSpace: 'pre-wrap',
                  fontFamily: SFT,
                  fontSize: 15,
                  lineHeight: '24px',
                  color: 'var(--color-text)',
                  minHeight: 200,
                }}
              >
                {suggestion.suggestedContent}
              </div>
            </div>
          </div>

          <aside
            className={`${styles['ArticleDetailViewEA-sidePane']} ${sidePaneOpen ? styles['ArticleDetailViewEA-sidePane--isOpen'] : ''}`}
            aria-hidden={!sidePaneOpen}
          >
            <div className={styles['ArticleDetailViewEA-sidePaneInner']}>
              <div className={styles['ArticleDetailViewEA-tabBar']}>
                <button
                  type="button"
                  className={`${styles['ArticleDetailViewEA-tab']} ${activeTab === 'details' ? styles['ArticleDetailViewEA-tab--isActive'] : ''}`}
                  onClick={() => setActiveTab('details')}
                  tabIndex={sidePaneOpen ? 0 : -1}
                >
                  Details
                </button>
                <button
                  type="button"
                  className={`${styles['ArticleDetailViewEA-tab']} ${activeTab === 'activity' ? styles['ArticleDetailViewEA-tab--isActive'] : ''}`}
                  onClick={() => setActiveTab('activity')}
                  tabIndex={sidePaneOpen ? 0 : -1}
                >
                  Activity
                </button>
              </div>

              {activeTab === 'details' ? (
                <div className={styles['ArticleDetailViewEA-tabPanel']}>
                  <section className={styles['ArticleDetailViewEA-section']}>
                    <div className={styles['ArticleDetailViewEA-sectionHeader']}>
                      <CaretDownMiniIcon />
                      Source tickets
                    </div>
                    <div className={styles['ArticleDetailViewEA-sectionBody']}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {suggestion.tickets.map(t => (
                          <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-text)', fontSize: 'var(--font-size-sm)' }}>
                            <span style={{ color: 'var(--color-icon)', display: 'flex' }}><TicketMiniIcon /></span>
                            {t.id}
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  <section className={styles['ArticleDetailViewEA-section']}>
                    <div className={styles['ArticleDetailViewEA-sectionHeader']}>
                      <CaretDownMiniIcon />
                      Properties
                    </div>
                    <div className={styles['ArticleDetailViewEA-sectionBody']}>
                      <div className={styles['ArticleDetailViewEA-propertyTable']}>
                        {[
                          { label: 'Created on', value: 'Today' },
                          { label: 'Last updated', value: '2 mins ago' },
                          { label: 'Updated by', value: 'Chris Lawson' },
                          { label: 'Created by', value: 'Asana' },
                        ].map(({ label, value }) => (
                          <div key={label} className={styles['ArticleDetailViewEA-propertyRow']}>
                            <div className={styles['ArticleDetailViewEA-propertyLabel']}>{label}</div>
                            <div className={styles['ArticleDetailViewEA-propertyDivider']} />
                            <div className={styles['ArticleDetailViewEA-propertyValue']}>{value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>
                </div>
              ) : (
                <div className={styles['ArticleDetailViewEA-tabPanel']}>
                  <div className={styles['ArticleDetailViewEA-sectionPlaceholder']}>
                    Activity will appear here once the article is published.
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      <PublishArticleModal
        open={publishOpen}
        onClose={() => setPublishOpen(false)}
        articleTitle={title}
        defaultFolderId={suggestion.targetProjectId}
        onPublish={handlePublish}
      />
    </>
  );
}
