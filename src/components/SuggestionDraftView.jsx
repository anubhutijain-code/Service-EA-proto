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
import { KbContentIcon } from './ServiceSecondaryNav';
import { SUGGESTIONS, JUMPSTART_SUGGESTIONS } from '../data/suggestions';
import { KB_PROJECTS } from '../data/knowledgeBase';
import { uid, persistPublishedArticle } from './publishArticle';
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

function PlusMiniIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M8 3.5v9M3.5 8h9" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 1a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 2a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm-.6 3a.5.5 0 0 1 .5-.5h.1a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0v-4Z" />
    </svg>
  );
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

export function PublishArticleModal({ open, onClose, defaultFolderId, onPublish }) {
  const folders = listKbFolders();
  const defaultName = folders.find(f => f.id === defaultFolderId)?.name ?? '';

  const [selectedId, setSelectedId] = useState(defaultFolderId);
  const [query, setQuery] = useState(defaultName);   // typeahead text
  const [dirty, setDirty] = useState(false);          // query reflects a filter, not the selection
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [creatingNew, setCreatingNew] = useState(false);
  const [newName, setNewName] = useState('');

  // The control lives inside the modal's overflow:auto body, so the menu is
  // portaled to <body> with fixed coords anchored to the control's rect — keeps
  // it from being clipped by the body / hidden behind the footer.
  const controlRef = useRef(null);
  const inputRef = useRef(null);
  const [menuRect, setMenuRect] = useState(null);

  const selectedFolder = folders.find(f => f.id === selectedId);

  // Fresh state each time the modal opens (reset during render, the
  // React-recommended alternative to a setState-in-effect).
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setSelectedId(defaultFolderId);
      setQuery(defaultName);
      setDirty(false);
      setMenuOpen(false);
      setCreatingNew(false);
      setNewName('');
    }
  }

  const filtered = dirty
    ? folders.filter(f => f.name.toLowerCase().includes(query.trim().toLowerCase()))
    : folders;
  const actionIndex = filtered.length; // "New knowledge base" row

  function openMenu() {
    if (controlRef.current) {
      const r = controlRef.current.getBoundingClientRect();
      setMenuRect({ top: r.bottom + 4, left: r.left, width: r.width });
    }
    setActiveIndex(0);
    setMenuOpen(true);
  }

  function closeMenu() {
    setMenuOpen(false);
    setDirty(false);
    setQuery(selectedFolder?.name ?? '');
  }

  function selectFolder(f) {
    setCreatingNew(false);
    setSelectedId(f.id);
    setQuery(f.name);
    setDirty(false);
    setMenuOpen(false);
  }

  function startCreate() {
    setMenuOpen(false);
    setNewName(dirty && query.trim() ? query.trim() : '');
    setCreatingNew(true);
  }

  function handleKeyDown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!menuOpen) openMenu();
      setActiveIndex(i => Math.min(i + 1, actionIndex));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex === actionIndex) startCreate();
      else if (filtered[activeIndex]) selectFolder(filtered[activeIndex]);
    } else if (e.key === 'Escape') {
      if (menuOpen) { e.preventDefault(); closeMenu(); }
    }
  }

  const canPublish = creatingNew ? true : !!selectedFolder;

  function handlePublish() {
    if (!canPublish) return;
    if (creatingNew) onPublish({ id: uid('kb-new'), name: newName.trim() || 'untitled', isNew: true });
    else onPublish({ id: selectedFolder.id, name: selectedFolder.name, isNew: false });
  }

  const controlBase = {
    display: 'flex', alignItems: 'center', gap: 8,
    width: '100%', height: 40, padding: '0 12px',
    border: '1px solid var(--border-strong)', borderRadius: 8,
    background: 'var(--background-weak)', fontFamily: SFT, fontSize: 14,
    color: 'var(--text)', boxSizing: 'border-box',
  };
  const textInputStyle = {
    width: '100%', height: 40, padding: '0 12px',
    border: '1px solid var(--border-strong)', borderRadius: 8,
    background: 'var(--background-weak)', fontFamily: SFT, fontSize: 14,
    color: 'var(--text)', boxSizing: 'border-box', outline: 'none',
  };
  const labelStyle = { fontFamily: SFT, fontSize: 12, fontWeight: 500, color: 'var(--text-weak)' };

  const rowBase = {
    position: 'relative', display: 'flex', alignItems: 'center', gap: 8,
    width: '100%', padding: '8px 16px', border: 'none', cursor: 'pointer',
    background: 'transparent', fontFamily: SFT, fontSize: 14, lineHeight: '22px',
    textAlign: 'left', boxSizing: 'border-box',
  };
  const leadingArtwork = {
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    minWidth: 24, padding: '3px 4px', flexShrink: 0, color: 'var(--icon)',
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={<span style={{ fontFamily: '"SF Pro Display", -apple-system, BlinkMacSystemFont, sans-serif', fontSize: 20, fontWeight: 500, lineHeight: '28px', letterSpacing: '0.38px' }}>Publish article</span>}
      size={560}
      hideClose
      headerDivider={false}
      footerDivider={false}
      footer={
        <>
          <ModalButton variant="secondary" onClick={onClose}>Cancel</ModalButton>
          <ModalButton variant="primary" disabled={!canPublish} onClick={handlePublish}>Confirm</ModalButton>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={labelStyle}>
            Choose a knowledge base <span style={{ color: 'var(--danger-text)' }}>*</span>
          </label>

          <div style={{ position: 'relative' }}>
            <div
              ref={controlRef}
              style={{ ...controlBase, cursor: creatingNew ? 'pointer' : 'text' }}
              onClick={() => { inputRef.current?.focus(); if (!menuOpen) openMenu(); }}
            >
              <span style={{ display: 'flex', color: 'var(--icon)' }}><FolderMiniIcon /></span>
              <input
                ref={inputRef}
                value={creatingNew ? 'New knowledge base' : query}
                readOnly={creatingNew}
                placeholder="Select a knowledge base"
                onFocus={e => { if (!creatingNew) e.target.select(); if (!menuOpen) openMenu(); }}
                onChange={e => { setQuery(e.target.value); setDirty(true); setActiveIndex(0); if (!menuOpen) openMenu(); }}
                onKeyDown={handleKeyDown}
                role="combobox"
                aria-expanded={menuOpen}
                aria-autocomplete="list"
                style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', cursor: creatingNew ? 'pointer' : 'text', fontFamily: SFT, fontSize: 14, color: 'var(--text)' }}
              />
              <span style={{ display: 'flex', color: 'var(--icon)' }}><CaretDownMiniIcon /></span>
            </div>
            {menuOpen && menuRect && createPortal(
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 1100 }} onClick={closeMenu} />
                <div
                  role="listbox"
                  style={{
                    position: 'fixed', top: menuRect.top, left: menuRect.left, width: menuRect.width, zIndex: 1101,
                    background: 'var(--background-weak)', border: '1px solid var(--border)', borderRadius: 4,
                    boxShadow: '0 5px 20px rgba(109,110,111,0.08)', padding: '4px 0', maxHeight: 280, overflowY: 'auto',
                  }}
                >
                  {filtered.map((f, i) => (
                    <div
                      key={f.id}
                      role="option"
                      aria-selected={i === activeIndex}
                      onMouseEnter={() => setActiveIndex(i)}
                      onMouseDown={e => e.preventDefault()}
                      onClick={() => selectFolder(f)}
                      style={{ ...rowBase, background: i === activeIndex ? 'var(--background-hover)' : 'transparent' }}
                    >
                      {i === activeIndex && (
                        <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'var(--selected-background-strong)' }} />
                      )}
                      <span style={leadingArtwork}><FolderMiniIcon /></span>
                      <span style={{ flex: 1, minWidth: 0, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {f.name}
                      </span>
                    </div>
                  ))}
                  <div
                    role="option"
                    aria-selected={activeIndex === actionIndex}
                    onMouseEnter={() => setActiveIndex(actionIndex)}
                    onMouseDown={e => e.preventDefault()}
                    onClick={startCreate}
                    style={{ ...rowBase, background: activeIndex === actionIndex ? 'var(--background-hover)' : 'transparent' }}
                  >
                    {activeIndex === actionIndex && (
                      <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'var(--selected-background-strong)' }} />
                    )}
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24, flexShrink: 0, color: 'var(--selected-text)' }}>
                      <PlusMiniIcon />
                    </span>
                    <span style={{ flex: 1, minWidth: 0, color: 'var(--selected-text)' }}>New knowledge base</span>
                  </div>
                </div>
              </>,
              document.body
            )}
          </div>
        </div>

        {creatingNew && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label style={labelStyle}>Name the knowledge base</label>
            <input
              autoFocus
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder="untitled"
              style={textInputStyle}
            />
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '9px 0', color: 'var(--text-weak)' }}>
          <span style={{ display: 'flex', padding: '3px 0', color: 'var(--icon)' }}><InfoIcon /></span>
          <p style={{ flex: 1, margin: 0, fontFamily: SFT, fontSize: 14, lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--text-weak)' }}>
            Once published, AI can cite the content to answer requests from Slack, emails, and the submitter portal. Also, all members in the workspace will be able to view the content.
          </p>
        </div>
      </div>
    </Modal>
  );
}

// ─── Main view ──────────────────────────────────────────────────────────────

export default function SuggestionDraftView() {
  const { suggestionId } = useParams();
  const navigate = useNavigate();
  const suggestion = [...SUGGESTIONS, ...JUMPSTART_SUGGESTIONS].find(s => String(s.id) === String(suggestionId));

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
                  {/* AI suggestion summary */}
                  <div style={{
                    display: 'flex', flexDirection: 'column', gap: 8,
                    padding: 12, borderRadius: 8,
                    background: 'var(--beta-background)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: 'var(--text)', display: 'flex' }}><KbContentIcon className="w-4 h-4" /></span>
                      <span style={{ fontFamily: SFT, fontSize: 14, fontWeight: 500, lineHeight: '20px', color: 'var(--text)' }}>
                        Suggestion summary
                      </span>
                    </div>
                    <div style={{ fontFamily: SFT, fontSize: 14, lineHeight: '22px', color: 'var(--text)' }}>
                      {suggestion.description}{' '}
                      <button
                        type="button"
                        onClick={() => navigate('/optimize-v2')}
                        style={{
                          border: 'none', background: 'transparent', padding: 0, margin: 0,
                          cursor: 'pointer', color: 'var(--selected-text)',
                          fontFamily: 'inherit', fontSize: 'inherit', lineHeight: 'inherit',
                        }}
                      >
                        View details
                      </button>
                    </div>
                  </div>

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

                  <section className={styles['ArticleDetailViewEA-section']}>
                    <div className={styles['ArticleDetailViewEA-sectionHeader']}>
                      <CaretDownMiniIcon />
                      Tickets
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
