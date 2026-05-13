import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Modal, { ModalButton } from './ui/Modal';
import Avatar from './ui/Avatar';
import GoogleDriveIcon from './ui/GoogleDriveIcon';
import SharePointIcon from './ui/SharePointIcon';
import IntegrationCard from './IntegrationCard';
import { GDRIVE_FOLDERS, formatRelativeTime } from '../data/knowledgeBase';
import { SFT, LIGA } from '../constants/typography';
import educationBooksImg from '../../assets/EducationBooks.png';

export { GoogleDriveIcon, SharePointIcon };

function GoogleGLogo() {
  return (
    <svg viewBox="0 0 18 18" width="16" height="16" aria-hidden="true">
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
      <path d="M3.964 10.707A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.707V4.961H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.039l3.007-2.332z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.961L3.964 7.293C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
    </svg>
  );
}

function FolderIllustration() {
  return (
    <svg viewBox="0 0 64 48" width="64" height="48" fill="none" aria-hidden="true">
      <rect x="2" y="14" width="44" height="30" rx="4" fill="var(--background-medium)" stroke="var(--border)" strokeWidth="1.5"/>
      <path d="M2 20h44" stroke="var(--border)" strokeWidth="1.5"/>
      <rect x="2" y="14" width="16" height="6" rx="2" fill="var(--border)"/>
      <rect x="10" y="8" width="44" height="30" rx="4" fill="var(--background-medium)" stroke="var(--border)" strokeWidth="1.5" opacity="0.7"/>
      <path d="M10 14h44" stroke="var(--border)" strokeWidth="1.5" opacity="0.7"/>
      <rect x="18" y="2" width="44" height="30" rx="4" fill="var(--background-medium)" stroke="var(--border)" strokeWidth="1.5" opacity="0.4"/>
      <path d="M18 8h44" stroke="var(--border)" strokeWidth="1.5" opacity="0.4"/>
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg className="animate-spin" viewBox="0 0 10 10" width="12" height="12" style={{ flexShrink: 0 }}>
      <circle cx="5" cy="5" r="3.5" stroke="var(--border-strong)" strokeWidth="1.5" fill="none" />
      <path d="M5 1.5A3.5 3.5 0 0 1 8.5 5" stroke="var(--selected-background-strong)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 1v8M4 6l3 3 3-3M1 12h12"/>
    </svg>
  );
}

function BooksIllustration() {
  return (
    <svg viewBox="0 0 120 120" width="120" height="120" fill="none" aria-hidden="true">
      <ellipse cx="60" cy="106" rx="36" ry="6" fill="rgba(0,0,0,0.07)"/>
      <g transform="rotate(-18 50 70)">
        <rect x="22" y="28" width="34" height="54" rx="3" fill="#4B8BFF"/>
        <rect x="22" y="28" width="7" height="54" rx="2" fill="#2E6ADB"/>
        <line x1="26" y1="38" x2="26" y2="75" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="31" y="44" width="18" height="2" rx="1" fill="rgba(255,255,255,0.3)"/>
        <rect x="31" y="49" width="14" height="2" rx="1" fill="rgba(255,255,255,0.3)"/>
      </g>
      <g transform="rotate(-5 55 70)">
        <rect x="38" y="22" width="36" height="60" rx="3" fill="#F06A56"/>
        <rect x="38" y="22" width="7" height="60" rx="2" fill="#D94E3A"/>
        <line x1="42" y1="32" x2="42" y2="75" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="48" y="38" width="18" height="2" rx="1" fill="rgba(255,255,255,0.3)"/>
        <rect x="48" y="43" width="22" height="2" rx="1" fill="rgba(255,255,255,0.3)"/>
      </g>
      <g transform="rotate(10 68 70)">
        <rect x="54" y="18" width="38" height="66" rx="3" fill="#1AABBA"/>
        <rect x="54" y="18" width="7" height="66" rx="2" fill="#0D8898"/>
        <line x1="58" y1="28" x2="58" y2="77" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="64" y="34" width="20" height="2" rx="1" fill="rgba(255,255,255,0.3)"/>
        <rect x="64" y="39" width="16" height="2" rx="1" fill="rgba(255,255,255,0.3)"/>
        <rect x="64" y="48" width="22" height="2" rx="1" fill="rgba(255,255,255,0.25)"/>
      </g>
    </svg>
  );
}

// ─── KBEAEmptyState ──────────────────────────────────────────────────────────

export function KBEAEmptyState({ onCreateClick }) {
  return (
    <div style={{
      flex: 1, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '0 32px 64px',
    }}>
      <img src={educationBooksImg} alt="" style={{ width: 120, height: 'auto' }} />
      <div style={{ paddingTop: 32, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, textAlign: 'center', maxWidth: 400 }}>
          <p style={{
            margin: 0,
            fontFamily: '"SF Pro Display", -apple-system, sans-serif',
            fontSize: 20, fontWeight: 500, lineHeight: '28px', letterSpacing: '0.38px',
            color: 'var(--text)', ...LIGA,
          }}>
            Establish your knowledge base
          </p>
          <p style={{
            margin: 0, fontFamily: SFT, fontSize: 14, lineHeight: '22px',
            letterSpacing: '-0.15px', color: 'var(--text-weak)', ...LIGA,
          }}>
            A knowledge base reduces ticket volume and enhances learning from resolved issues.
          </p>
        </div>
        <div style={{ paddingTop: 32 }}>
          <button
            onClick={onCreateClick}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              height: 40, padding: '0 18px',
              border: '1px solid var(--border)', borderRadius: 6,
              cursor: 'pointer', background: 'var(--surface)',
              fontFamily: SFT, fontSize: 14, fontWeight: 500, color: 'var(--text)', ...LIGA,
            }}
          >
            <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 1v10M1 6h10"/>
            </svg>
            Create a knowledge base
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── CreateKnowledgeBaseModal ─────────────────────────────────────────────────

export function CreateKnowledgeBaseModal({ open, onClose }) {
  const [name, setName] = useState('');

  useEffect(() => {
    if (open) setName('');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const hdrBtn = {
    height: 32, padding: '0 12px', borderRadius: 6, cursor: 'pointer',
    fontFamily: SFT, fontSize: 13, fontWeight: 500, ...LIGA,
    border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
  };

  return createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'white', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{
        flexShrink: 0, height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '8px 16px', borderBottom: '1px solid var(--border)',
      }}>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Create knowledge base"
          style={{
            border: 'none', outline: 'none', background: 'transparent',
            fontFamily: '"SF Pro Display", -apple-system, sans-serif',
            fontSize: 20, fontWeight: 500, color: 'var(--text)',
            width: 320, ...LIGA,
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button style={hdrBtn}>Share</button>
          <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 2px' }} />
          <button style={hdrBtn} onClick={onClose}>Cancel</button>
          <button style={{
            ...hdrBtn,
            border: 'none',
            background: 'var(--selected-background-strong)',
            color: 'var(--selected-text-strong)',
          }}>
            Create
          </button>
        </div>
      </div>

      {/* Content */}
      <div style={{
        flex: 1, overflowY: 'auto',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '24px 16px',
      }}>
        <div style={{ width: 480, display: 'flex', flexDirection: 'column', gap: 4 }}>

          {/* Name section */}
          <div style={{ background: 'white', borderRadius: 8, padding: '16px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 3, paddingLeft: 16 }}>
              <span style={{ fontFamily: SFT, fontSize: 14, fontWeight: 500, color: 'var(--text-weak)', ...LIGA }}>Name</span>
              <span style={{ color: '#C62828', fontSize: 11, lineHeight: 1 }}>*</span>
            </div>
            <div style={{ padding: '0 16px' }}>
              <input
                placeholder="e.g. IT-support"
                style={{
                  width: '100%', boxSizing: 'border-box',
                  height: 36, padding: '0 12px',
                  border: '1px solid var(--border)', borderRadius: 6,
                  outline: 'none', fontFamily: SFT, fontSize: 14,
                  color: 'var(--text)', background: 'white', ...LIGA,
                }}
              />
            </div>
          </div>

          {/* Integrations section */}
          <div style={{ background: 'white', borderRadius: 8, padding: '16px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ paddingLeft: 16 }}>
              <span style={{ fontFamily: SFT, fontSize: 14, fontWeight: 500, color: 'var(--text-weak)', ...LIGA }}>Integrations</span>
            </div>
            <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <IntegrationCard type="google-drive" />
              <IntegrationCard type="sharepoint" />
            </div>
          </div>

          {/* Upload documents section */}
          <div style={{ background: 'white', borderRadius: 8, padding: '8px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ fontFamily: SFT, fontSize: 14, fontWeight: 500, color: 'var(--text-weak)', ...LIGA }}>Upload documents</span>
            <div style={{
              background: 'var(--background-medium)',
              border: '1px dashed var(--border-strong)',
              borderRadius: 6, height: 138,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14,
            }}>
              <div style={{ background: 'white', borderRadius: 32, padding: 8, display: 'flex' }}>
                <DownloadIcon />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <span style={{ fontFamily: SFT, fontSize: 13, fontWeight: 500, color: 'var(--text)', ...LIGA }}>Drag &amp; Drop or Choose file to upload</span>
                <span style={{ fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA }}>Supported format: PDF, xls, docx, jpg, png</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>,
    document.body
  );
}

// ─── KBEmptyState ──────────────────────────────────────────────────────────────

export function KBEmptyState({ onGoogleDriveClick }) {
  const btnBase = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 16px',
    borderRadius: 8,
    border: '1px solid var(--border)',
    background: 'var(--surface)',
    fontFamily: SFT,
    fontSize: 14,
    fontWeight: 500,
    color: 'var(--text)',
    cursor: 'pointer',
    ...LIGA,
  };

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      padding: '0 32px 64px',
    }}>
      <FolderIllustration />
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <p style={{ margin: 0, fontFamily: SFT, fontSize: 18, fontWeight: 500, color: 'var(--text)', ...LIGA }}>
          Connect your knowledge source
        </p>
        <p style={{ margin: 0, fontFamily: SFT, fontSize: 13, color: 'var(--text-weak)', ...LIGA }}>
          Sync articles from your existing tools to power AI responses.
        </p>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button style={btnBase} onClick={onGoogleDriveClick}>
          <GoogleDriveIcon size={18} />
          Google Drive
        </button>
        <button
          style={{ ...btnBase, opacity: 0.45, cursor: 'not-allowed' }}
          disabled
        >
          <SharePointIcon size={18} />
          SharePoint
        </button>
      </div>
    </div>
  );
}

// ─── GoogleDriveConnectModal ───────────────────────────────────────────────────

let gdriveAuthed = false;

const GDRIVE_URL_RE = /drive\.google\.com(?:\/drive)?\/folders\/([a-zA-Z0-9_-]+)/;

function parseDriveFolderLink(value) {
  const m = value.match(GDRIVE_URL_RE);
  if (!m) return null;
  const folderId = m[1];
  return {
    id: `link-${folderId}`,
    name: `Linked folder`,
    itemCount: null,
    type: 'folder',
    url: value.trim(),
    folderId,
  };
}

export function GoogleDriveConnectModal({ open, onClose, onFolderSync }) {
  const [step, setStep] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState('');

  const linkedFolder = parseDriveFolderLink(search);

  useEffect(() => {
    if (open) {
      setStep(gdriveAuthed ? 2 : 1);
      setSelectedId(null);
      setSearch('');
    }
  }, [open]);

  // Auto-select when a valid link is pasted
  useEffect(() => {
    if (linkedFolder) setSelectedId(linkedFolder.id);
  }, [linkedFolder?.id]);

  function handleSyncFolder() {
    const folder = linkedFolder ?? GDRIVE_FOLDERS.find(f => f.id === selectedId);
    if (folder) {
      onFolderSync(folder);
      onClose();
    }
  }

  if (step === 1) {
    return (
      <Modal
        open={open}
        onClose={onClose}
        title="Connect Google Drive"
        size="sm"
        footer={<ModalButton variant="secondary" onClick={onClose}>Cancel</ModalButton>}
      >
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          padding: '8px 0 4px',
          textAlign: 'center',
        }}>
          <GoogleDriveIcon size={48} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <p style={{ margin: 0, fontFamily: SFT, fontSize: 15, fontWeight: 600, color: 'var(--text)', ...LIGA }}>
              Sign in to connect Google Drive
            </p>
            <p style={{ margin: 0, fontFamily: SFT, fontSize: 13, color: 'var(--text-weak)', ...LIGA }}>
              You'll choose which folders Asana can access.
            </p>
          </div>
          <button
            onClick={() => { gdriveAuthed = true; setStep(2); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              width: '100%',
              padding: '10px 16px',
              borderRadius: 8,
              border: '1px solid var(--border)',
              background: 'white',
              fontFamily: SFT,
              fontSize: 14,
              fontWeight: 500,
              color: '#1E1F21',
              cursor: 'pointer',
              ...LIGA,
            }}
          >
            <GoogleGLogo />
            Sign in with Google
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Select a folder to sync"
      size="md"
      footer={
        <>
          <ModalButton variant="secondary" onClick={onClose}>Cancel</ModalButton>
          <ModalButton variant="primary" disabled={!selectedId} onClick={handleSyncFolder}>
            Sync folder
          </ModalButton>
        </>
      }
    >
      {/* Search input */}
      <div style={{ position: 'relative', marginBottom: 8 }}>
        <svg
          viewBox="0 0 16 16" width="14" height="14" fill="none"
          stroke="var(--text-weak)" strokeWidth="1.5" strokeLinecap="round"
          aria-hidden="true"
          style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
        >
          <circle cx="6.5" cy="6.5" r="4.5" /><path d="M11 11l2.5 2.5" />
        </svg>
        <input
          type="text"
          placeholder="Search or paste a folder link"
          value={search}
          onChange={e => setSearch(e.target.value)}
          autoFocus
          style={{
            width: '100%', height: 32, padding: '0 10px 0 30px',
            border: '1px solid var(--border)', borderRadius: 6,
            background: 'var(--background-weak)',
            fontFamily: SFT, fontSize: 13, color: 'var(--text)', ...LIGA,
            boxSizing: 'border-box', outline: 'none',
          }}
        />
      </div>
      <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-weak)', fontFamily: SFT, textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 16, marginBottom: 4, ...LIGA }}>
        {linkedFolder ? 'Folder from link' : 'All available folders'}
      </div>
      <div style={{ height: 280, overflowY: 'auto', margin: '0 -20px' }}>
        {linkedFolder ? (
          <button
            onClick={() => setSelectedId(linkedFolder.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              width: '100%', height: 48, padding: '0 20px',
              background: 'var(--selected-background)',
              border: 'none', borderBottom: '1px solid var(--border)',
              cursor: 'pointer', textAlign: 'left',
            }}
          >
            <div style={{
              width: 14, height: 14, borderRadius: '50%', flexShrink: 0, boxSizing: 'border-box',
              border: '4px solid var(--selected-background-strong)', background: 'white',
            }} />
            <GoogleDriveIcon size={16} />
            <span style={{ flex: 1, fontFamily: SFT, fontSize: 13, fontWeight: 500, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', ...LIGA }}>
              {linkedFolder.url}
            </span>
          </button>
        ) : GDRIVE_FOLDERS.filter(f => f.name.toLowerCase().includes(search.toLowerCase())).map(folder => {
          const selected = folder.id === selectedId;
          return (
            <button
              key={folder.id}
              onClick={() => setSelectedId(folder.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                width: '100%',
                height: 48,
                padding: '0 20px',
                background: selected ? 'var(--selected-background)' : 'transparent',
                border: 'none',
                borderBottom: '1px solid var(--border)',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              {/* Radio circle */}
              <div style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                border: selected ? '4px solid var(--selected-background-strong)' : '1.5px solid var(--border-strong)',
                flexShrink: 0,
                background: selected ? 'white' : 'transparent',
                boxSizing: 'border-box',
              }} />
              <GoogleDriveIcon size={16} />
              <span style={{ flex: 1, fontFamily: SFT, fontSize: 13, fontWeight: 500, color: 'var(--text)', ...LIGA }}>
                {folder.name}
              </span>
              <span style={{ fontFamily: SFT, fontSize: 12, color: 'var(--text-disabled)', flexShrink: 0, ...LIGA }}>
                {folder.itemCount} items
              </span>
            </button>
          );
        })}
      </div>

      {/* Warning banner — shown when a folder is selected */}
      {selectedId && (
        <div style={{
          display: 'flex', gap: 8, alignItems: 'flex-start',
          marginTop: 12, padding: '10px 12px',
          background: 'var(--warning-background)',
          border: '1px solid var(--warning-background-strong)',
          borderRadius: 6,
        }}>
          {/* Warning icon */}
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: 1 }}>
            <path d="M8 1.5L1 13.5h14L8 1.5z" fill="var(--warning-background-strong)" stroke="var(--warning-background-strong)" strokeWidth="0.5" strokeLinejoin="round"/>
            <path d="M8 6v3.5M8 11v.5" stroke="var(--warning-text)" strokeWidth="1.4" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: SFT, fontSize: 12, color: 'var(--warning-text)', lineHeight: '18px', ...LIGA }}>
            AI will leverage everything you add to the knowledge base to answer requests coming from different channels, including Slack, email and submitter portal.
          </span>
        </div>
      )}
    </Modal>
  );
}

// ─── SyncedFolderRow ──────────────────────────────────────────────────────────

export function SyncedFolderRow({ folder, syncing, onClick }) {
  const sourceType = folder.sourceType ?? (folder.source === 'gdrive' ? 'External' : 'Internal');

  return (
    <div
      onClick={!syncing ? onClick : undefined}
      style={{
        display: 'flex',
        alignItems: 'center',
        height: 52,
        padding: '0 24px',
        borderBottom: '1px solid var(--border)',
        gap: 16,
        cursor: syncing ? 'default' : 'pointer',
        transition: 'background 0.1s',
      }}
      onMouseEnter={e => { if (!syncing) e.currentTarget.style.background = 'var(--background-medium)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
    >
      {/* Icon box */}
      <div style={{
        width: 32, height: 32, borderRadius: 8, flexShrink: 0,
        border: '1px solid var(--border)',
        background: 'var(--background-medium)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
          <path d="M1.5 3.5A1.5 1.5 0 013 2h3.379a1.5 1.5 0 011.06.44l.622.621A1.5 1.5 0 009.12 3.5H13a1.5 1.5 0 011.5 1.5v7A1.5 1.5 0 0113 13.5H3A1.5 1.5 0 011.5 12V3.5z" fill="var(--icon)"/>
        </svg>
      </div>

      {/* Name */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <span style={{
          fontFamily: SFT, fontSize: 14, fontWeight: 500,
          color: 'var(--text)',
          display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          ...LIGA,
        }}>
          {folder.name}
        </span>
      </div>

      {/* Sources pill */}
      <div style={{ width: 200, padding: '0 8px', display: 'flex', alignItems: 'center' }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center',
          padding: '2px 8px', borderRadius: 999,
          border: '1px solid var(--border)',
          fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)',
          ...LIGA,
        }}>
          {sourceType}
        </span>
      </div>

      {/* Articles */}
      <div style={{ width: 100, padding: '0 8px', display: 'flex', alignItems: 'center', gap: 6 }}>
        {syncing ? (
          <SpinnerIcon />
        ) : (
          <span style={{ fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA }}>
            {folder.articleCount}
          </span>
        )}
      </div>

      {/* Last updated */}
      <div style={{ width: 100, padding: '0 8px', fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA }}>
        {!syncing && folder.syncedAt ? formatRelativeTime(folder.syncedAt) : '—'}
      </div>
    </div>
  );
}
