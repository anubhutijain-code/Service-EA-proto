import { useState, useEffect } from 'react';
import Modal, { ModalButton } from './ui/Modal';
import Avatar from './ui/Avatar';
import { GDRIVE_FOLDERS, formatRelativeTime } from '../data/knowledgeBase';
import { SFT, LIGA } from '../constants/typography';

// ─── Icons ────────────────────────────────────────────────────────────────────

export function GoogleDriveIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <polygon points="8.5,14 1,14 5,21 12.5,21" fill="#34A853" />
      <polygon points="15.5,14 23,14 19,21 11.5,21" fill="#4285F4" />
      <polygon points="12,3 8,10 12,17 16,10" fill="#FBBC04" />
      <polygon points="8,10 1,14 5,21 12,17" fill="#0F9D58" />
      <polygon points="16,10 23,14 19,21 12,17" fill="#1A73E8" />
      <polygon points="12,3 8,10 16,10" fill="#EA4335" />
    </svg>
  );
}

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
          <svg viewBox="0 0 18 18" width="18" height="18" fill="none" aria-hidden="true">
            <rect width="18" height="18" rx="2" fill="#00A4EF"/>
            <path d="M4 9h10M9 4v10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          SharePoint
        </button>
      </div>
    </div>
  );
}

// ─── GoogleDriveConnectModal ───────────────────────────────────────────────────

export function GoogleDriveConnectModal({ open, onClose, onFolderSync }) {
  const [step, setStep] = useState(1);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    if (open) {
      setStep(1);
      setSelectedId(null);
    }
  }, [open]);

  function handleSyncFolder() {
    const folder = GDRIVE_FOLDERS.find(f => f.id === selectedId);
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
            onClick={() => setStep(2)}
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
      <div style={{ maxHeight: 320, overflowY: 'auto', margin: '0 -20px' }}>
        {GDRIVE_FOLDERS.map(folder => {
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
                background: selected ? 'var(--selected-background-strong)' : 'transparent',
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
    </Modal>
  );
}

// ─── SyncedFolderRow ──────────────────────────────────────────────────────────

export function SyncedFolderRow({ folder, syncing, onClick }) {
  const metaStyle = {
    fontFamily: SFT,
    fontSize: 13,
    color: 'var(--text-weak)',
    opacity: syncing ? 0.3 : 1,
    ...LIGA,
  };

  return (
    <div
      onClick={!syncing ? onClick : undefined}
      style={{
        display: 'flex',
        alignItems: 'center',
        height: 52,
        padding: '0 32px',
        borderBottom: '1px solid var(--border)',
        gap: 12,
        cursor: syncing ? 'default' : 'pointer',
        transition: 'background 0.1s',
      }}
      onMouseEnter={e => { if (!syncing) e.currentTarget.style.background = 'var(--background-medium)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
    >
      {/* Source icon */}
      <div style={{ width: 32, flexShrink: 0, display: 'flex', alignItems: 'center' }}>
        <GoogleDriveIcon size={16} />
      </div>

      {/* Folder name */}
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <span style={{
          fontFamily: SFT,
          fontSize: 14,
          fontWeight: 500,
          color: 'var(--text)',
          display: 'block',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          ...LIGA,
        }}>
          {folder.name}
        </span>
      </div>

      {/* Articles / syncing */}
      <div style={{ width: 120, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
        {syncing ? (
          <>
            <SpinnerIcon />
            <span style={{ fontFamily: SFT, fontSize: 13, color: 'var(--text-disabled)', ...LIGA }}>Syncing…</span>
          </>
        ) : (
          <span style={{ fontFamily: SFT, fontSize: 13, color: 'var(--text-weak)', ...LIGA }}>
            {folder.articleCount} articles
          </span>
        )}
      </div>

      {/* Owner */}
      <div style={{ width: 160, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 6, ...metaStyle }}>
        <Avatar name={folder.ownerName} size={20} />
        <span style={{ fontSize: 13, fontFamily: SFT, ...LIGA }}>{folder.ownerName}</span>
      </div>

      {/* Last synced */}
      <div style={{ width: 140, flexShrink: 0, ...metaStyle }}>
        {!syncing && folder.syncedAt ? formatRelativeTime(folder.syncedAt) : '—'}
      </div>

      {/* Category */}
      <div style={{ width: 120, flexShrink: 0, opacity: syncing ? 0.3 : 1 }}>
        <span style={{
          display: 'inline-block',
          padding: '2px 8px',
          borderRadius: 12,
          background: 'var(--background-medium)',
          fontFamily: SFT,
          fontSize: 12,
          color: 'var(--text-weak)',
          ...LIGA,
        }}>
          {folder.category}
        </span>
      </div>
    </div>
  );
}
