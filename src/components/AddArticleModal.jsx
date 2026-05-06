import { useState, useRef, useEffect } from 'react';
import Modal, { ModalButton } from './ui/Modal';
import GoogleDriveIcon from './ui/GoogleDriveIcon';
import SharePointIcon from './ui/SharePointIcon';
import { GDRIVE_FOLDERS } from '../data/knowledgeBase';
import { SFT, LIGA } from '../constants/typography';

// ─── Icons ────────────────────────────────────────────────────────────────────

function GoogleDocsIcon({ size = 16 }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true">
      <path d="M4 1h5.5L13 4.5V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z" fill="#4285F4" />
      <path d="M9.5 1v3.5H13" fill="#A1C4FD" />
      <path d="M5.5 8h5M5.5 10h5M5.5 12h3" stroke="white" strokeWidth="0.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function UploadIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} fill="none" stroke="var(--text-disabled)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 14v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2M10 13V3M6 7l4-4 4 4" />
    </svg>
  );
}

function PencilIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} fill="none" stroke="var(--text-disabled)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.5 2.5a2.12 2.12 0 0 1 3 3L6 17l-4 1 1-4 11.5-11.5z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M3 3l10 10M13 3L3 13" />
    </svg>
  );
}

// ─── Option row in "Choose source" screen ─────────────────────────────────────

function OptionRow({ icon, title, subtitle, buttonLabel, onClick, disabled }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '14px 0',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 10, flexShrink: 0,
        background: 'var(--background-medium)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: SFT, fontSize: 14, fontWeight: 500, color: 'var(--text)', ...LIGA }}>{title}</div>
        <div style={{ fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA }}>{subtitle}</div>
      </div>
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        style={{
          height: 28, padding: '0 12px', borderRadius: 6, flexShrink: 0,
          fontFamily: SFT, fontSize: 12, fontWeight: 500,
          border: '1px solid var(--border)', cursor: disabled ? 'default' : 'pointer',
          background: 'var(--surface)', color: disabled ? 'var(--text-disabled)' : 'var(--text)',
          opacity: disabled ? 0.5 : 1,
          ...LIGA,
        }}
      >
        {buttonLabel}
      </button>
    </div>
  );
}

// ─── GDrive picker screen ─────────────────────────────────────────────────────

function GDrivePickerScreen({ onBack, onSync }) {
  const [searchText, setSearchText] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    if (!dropdownOpen) return;
    function onMouseDown(e) {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target) &&
        inputRef.current && !inputRef.current.contains(e.target)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [dropdownOpen]);

  const filtered = GDRIVE_FOLDERS.filter(f =>
    f.name.toLowerCase().includes(searchText.toLowerCase())
  );

  function handleSelect(item) {
    setSelectedItem(item);
    setSearchText(item.name);
    setDropdownOpen(false);
  }

  function handleInputFocus() {
    setDropdownOpen(true);
    if (selectedItem) {
      setSearchText('');
      setSelectedItem(null);
    }
  }

  return (
    <Modal
      open
      onClose={onBack}
      title="Sync from Google drive"
      size="sm"
      footer={
        <>
          <ModalButton variant="secondary" onClick={onBack}>Back</ModalButton>
          <ModalButton variant="primary" disabled={!selectedItem} onClick={() => onSync(selectedItem)}>
            Sync
          </ModalButton>
        </>
      }
    >
      <div style={{ padding: '4px 0 0', minHeight: 420 }}>
        {/* Label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginBottom: 8 }}>
          <span style={{ fontFamily: SFT, fontSize: 12, fontWeight: 500, color: 'var(--text-weak)', ...LIGA }}>Choose a folder</span>
          <span style={{ color: '#C62828', fontSize: 11, lineHeight: 1 }}>*</span>
        </div>

        {/* Input + dropdown */}
        <div style={{ position: 'relative' }}>
          <input
            ref={inputRef}
            type="text"
            value={searchText}
            onChange={e => { setSearchText(e.target.value); setSelectedItem(null); setDropdownOpen(true); }}
            onFocus={handleInputFocus}
            placeholder="Search…"
            style={{
              width: '100%', boxSizing: 'border-box',
              height: 36, padding: '0 12px',
              border: `1px solid ${dropdownOpen ? 'var(--selected-background-strong)' : 'var(--border)'}`,
              borderRadius: 6, outline: 'none',
              fontFamily: SFT, fontSize: 14, color: 'var(--text)',
              background: 'var(--surface)',
              ...LIGA,
            }}
          />

          {dropdownOpen && filtered.length > 0 && (
            <div
              ref={dropdownRef}
              style={{
                position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0,
                background: 'var(--background-weak)', border: '1px solid var(--border)',
                borderRadius: 4, boxShadow: '0 6px 12px rgba(109,110,111,0.12)',
                zIndex: 50, maxHeight: 360, overflowY: 'auto',
                padding: '4px 0',
              }}
            >
              {filtered.map((item, idx) => {
                const isFirst = idx === 0 && !selectedItem;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseDown={e => { e.preventDefault(); handleSelect(item); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      width: '100%', minHeight: 36, padding: '4px 12px',
                      border: 'none', background: isFirst ? 'var(--background-medium)' : 'transparent',
                      borderLeft: isFirst ? '3px solid var(--selected-background-strong)' : '3px solid transparent',
                      cursor: 'pointer', textAlign: 'left',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'var(--background-medium)';
                      e.currentTarget.style.borderLeftColor = 'var(--selected-background-strong)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = isFirst ? 'var(--background-medium)' : 'transparent';
                      e.currentTarget.style.borderLeftColor = isFirst ? 'var(--selected-background-strong)' : 'transparent';
                    }}
                  >
                    {item.type === 'doc'
                      ? <GoogleDocsIcon size={16} />
                      : <GoogleDriveIcon size={16} />
                    }
                    <span style={{ flex: 1, fontFamily: SFT, fontSize: 14, color: 'var(--text)', ...LIGA }}>
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

// ─── AddArticleModal ──────────────────────────────────────────────────────────

export default function AddArticleModal({ open, onClose, onArticleAdded }) {
  const [step, setStep] = useState('choose');

  useEffect(() => {
    if (open) setStep('choose');
  }, [open]);

  if (!open) return null;

  if (step === 'gdrive') {
    return (
      <GDrivePickerScreen
        onBack={() => setStep('choose')}
        onSync={(item) => {
          onArticleAdded(item);
          onClose();
        }}
      />
    );
  }

  // step === 'choose'
  return (
    <Modal
      open
      onClose={onClose}
      title="Add article"
      size="md"
    >
      <div>
        <OptionRow
          icon={<GoogleDriveIcon size={20} />}
          title="Google Drive"
          subtitle="Sync from Google Drive folders"
          buttonLabel="Sync"
          onClick={() => setStep('gdrive')}
        />
        <OptionRow
          icon={<SharePointIcon size={20} />}
          title="Microsoft SharePoint"
          subtitle="Sync from SharePoint libraries"
          buttonLabel="Connect"
          disabled
        />
        <OptionRow
          icon={<UploadIcon />}
          title="Upload documents"
          subtitle="Upload PDF, docx, xlsx, and more"
          buttonLabel="Upload"
          disabled
        />
        <OptionRow
          icon={<PencilIcon />}
          title="Create from scratch"
          subtitle="Write a new article manually"
          buttonLabel="Create"
          disabled
          style={{ borderBottom: 'none' }}
        />
      </div>
    </Modal>
  );
}
