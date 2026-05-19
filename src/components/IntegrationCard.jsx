import { useState, useRef, useEffect } from 'react';
import GoogleDriveIcon from './ui/GoogleDriveIcon';
import SharePointIcon from './ui/SharePointIcon';
import OAuthFlow from './OAuthFlow';
import { GDRIVE_FOLDERS } from '../data/knowledgeBase';
import { SFT, LIGA } from '../constants/typography';

const CONFIG = {
  'google-drive': {
    appType: 'google-drive',
    Icon: GoogleDriveIcon,
    appName: 'Google drive',
    subtitle: 'Sync from Google drive folders',
  },
  'sharepoint': {
    appType: 'sharepoint',
    Icon: SharePointIcon,
    appName: 'Microsoft Sharepoint',
    subtitle: 'Sync from Sharepoint libraries',
  },
};

const hdrBtn = {
  height: 32, padding: '0 12px', borderRadius: 6, cursor: 'pointer',
  fontFamily: SFT, fontSize: 13, fontWeight: 500, ...LIGA,
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
};

const primaryBtn = {
  ...hdrBtn,
  border: 'none',
  background: 'var(--selected-background-strong)',
  color: 'var(--selected-text-strong)',
};

function DotsIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
      <circle cx="4" cy="8" r="1.5"/>
      <circle cx="8" cy="8" r="1.5"/>
      <circle cx="12" cy="8" r="1.5"/>
    </svg>
  );
}

export default function IntegrationCard({ type, defaultAuthed = false, onAuthed }) {
  const { appType, Icon, appName, subtitle } = CONFIG[type];

  // States: idle | oauth | connected | selecting | confirming | synced
  const [cardState, setCardState] = useState(() => defaultAuthed ? 'connected' : 'idle');
  const [searchText, setSearchText] = useState('');
  const [pendingFolders, setPendingFolders] = useState([]);
  const [syncedFolders, setSyncedFolders] = useState([]);

  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  // Close dropdown on click-outside
  useEffect(() => {
    if (cardState !== 'selecting') return;
    function onMouseDown(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target) &&
          inputRef.current && !inputRef.current.contains(e.target)) {
        if (pendingFolders.length > 0) {
          setCardState('confirming');
        } else {
          setCardState('connected');
        }
      }
    }
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [cardState, pendingFolders.length]);

  // Focus input when entering selecting state
  useEffect(() => {
    if (cardState === 'selecting') {
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [cardState]);

  function handleConnect() { setCardState('oauth'); }
  function handleOAuthComplete() {
    setCardState('connected');
    setPendingFolders([]);
    onAuthed?.();
  }
  function handleOAuthCancel() { setCardState('idle'); }

  function handleInputClick() {
    setCardState('selecting');
    setSearchText('');
  }

  function handleFolderSelect(folder) {
    const already = syncedFolders.find(f => f.id === folder.id) ||
                    pendingFolders.find(f => f.id === folder.id);
    if (already) return;
    const next = [...pendingFolders, folder];
    setPendingFolders(next);
    setSearchText('');
    if (next.length > 0) setCardState('confirming');
    // Reopen selecting so user can pick more
    setTimeout(() => setCardState('selecting'), 0);
  }

  function handleRemovePending(id) {
    const next = pendingFolders.filter(f => f.id !== id);
    setPendingFolders(next);
    if (next.length === 0) setCardState('connected');
  }

  function handleCancel() {
    setPendingFolders([]);
    setSearchText('');
    setCardState('connected');
  }

  function handleSync() {
    const newFolders = pendingFolders.map(f => ({ ...f, articleCount: f.itemCount }));
    setSyncedFolders(prev => [...prev, ...newFolders]);
    setPendingFolders([]);
    setSearchText('');
    setCardState('synced');
  }

  const filteredFolders = GDRIVE_FOLDERS.filter(f => {
    const notSynced = !syncedFolders.find(s => s.id === f.id);
    const notPending = !pendingFolders.find(p => p.id === f.id);
    const matchesSearch = f.name.toLowerCase().includes(searchText.toLowerCase());
    return notSynced && notPending && matchesSearch;
  });

  const cardWrap = {
    border: '1px solid var(--border)', borderRadius: 8, padding: 16,
    background: 'white', display: 'flex', gap: 16, alignItems: 'flex-start',
  };

  const iconCol = { paddingTop: 4, flexShrink: 0 };

  const rightCol = { flex: 1, display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 };

  const titleBlock = (
    <div>
      <p style={{ margin: 0, fontFamily: SFT, fontSize: 14, fontWeight: 500, color: 'var(--text)', ...LIGA }}>{appName}</p>
      <p style={{ margin: 0, fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA }}>{subtitle}</p>
    </div>
  );

  // ── idle ─────────────────────────────────────────────────────────────────────
  if (cardState === 'idle') {
    return (
      <div style={cardWrap}>
        <div style={iconCol}><Icon size={20}/></div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          {titleBlock}
          <button onClick={handleConnect} style={{ ...hdrBtn, flexShrink: 0 }}>Connect</button>
        </div>
        <OAuthFlow appType={appType} open={false} onComplete={handleOAuthComplete} onCancel={handleOAuthCancel}/>
      </div>
    );
  }

  // ── oauth ────────────────────────────────────────────────────────────────────
  if (cardState === 'oauth') {
    return (
      <>
        <div style={cardWrap}>
          <div style={iconCol}><Icon size={20}/></div>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            {titleBlock}
            <button style={{ ...hdrBtn, flexShrink: 0, opacity: 0.5, cursor: 'default' }} disabled>Connect</button>
          </div>
        </div>
        <OAuthFlow appType={appType} open={true} onComplete={handleOAuthComplete} onCancel={handleOAuthCancel}/>
      </>
    );
  }

  // ── connected / selecting / confirming ───────────────────────────────────────
  if (cardState === 'connected' || cardState === 'selecting' || cardState === 'confirming') {
    const isSelecting = cardState === 'selecting';
    const isConfirming = cardState === 'confirming';

    return (
      <div style={cardWrap}>
        <div style={iconCol}><Icon size={20}/></div>
        <div style={rightCol}>
          {titleBlock}

          {/* Input trigger / token field */}
          <div style={{ position: 'relative' }}>
            <div
              ref={inputRef}
              onClick={handleInputClick}
              style={{
                minHeight: 36, padding: '4px 8px',
                border: `1px solid ${isSelecting ? 'var(--selected-background-strong)' : 'var(--border)'}`,
                borderRadius: 6, cursor: 'text', background: 'white',
                display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4,
                outline: isSelecting ? '2px solid rgba(70,128,255,0.25)' : 'none',
                outlineOffset: 1,
              }}
            >
              {/* Pending tokens */}
              {pendingFolders.map(f => (
                <span
                  key={f.id}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    border: '1px solid var(--border)', borderRadius: 4,
                    padding: '2px 6px', fontSize: 12, fontFamily: SFT,
                    color: 'var(--text)', background: 'white', ...LIGA,
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Icon size={12}/>
                  {f.name}
                  <button
                    onClick={e => { e.stopPropagation(); handleRemovePending(f.id); }}
                    style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, lineHeight: 1, color: 'var(--text-weak)', fontSize: 14 }}
                  >×</button>
                </span>
              ))}

              {/* Search input */}
              {isSelecting ? (
                <input
                  value={searchText}
                  onChange={e => setSearchText(e.target.value)}
                  style={{
                    border: 'none', outline: 'none', background: 'transparent',
                    fontFamily: SFT, fontSize: 13, color: 'var(--text)',
                    flex: 1, minWidth: 80, ...LIGA,
                  }}
                  placeholder={pendingFolders.length === 0 ? 'Add folders to sync…' : ''}
                />
              ) : (
                pendingFolders.length === 0 && (
                  <span style={{ fontFamily: SFT, fontSize: 13, color: 'var(--text-disabled)', ...LIGA }}>
                    Add folders to sync…
                  </span>
                )
              )}
            </div>

            {/* Typeahead dropdown */}
            {isSelecting && filteredFolders.length > 0 && (
              <div
                ref={dropdownRef}
                style={{
                  position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0,
                  background: 'white', border: '1px solid var(--border)',
                  borderRadius: 4, boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                  zIndex: 50, minWidth: 184, maxHeight: 220, overflowY: 'auto',
                  padding: '4px 0',
                }}
              >
                {filteredFolders.map((folder, idx) => (
                  <button
                    key={folder.id}
                    onMouseDown={e => { e.preventDefault(); handleFolderSelect(folder); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8,
                      width: '100%', height: 36, padding: '0 12px',
                      border: 'none', background: 'transparent', cursor: 'pointer',
                      textAlign: 'left',
                      borderLeft: idx === 0 ? '3px solid var(--selected-background-strong)' : '3px solid transparent',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'var(--background-medium)';
                      e.currentTarget.style.borderLeftColor = 'var(--selected-background-strong)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.borderLeftColor = idx === 0 ? 'var(--selected-background-strong)' : 'transparent';
                    }}
                  >
                    <Icon size={14}/>
                    <span style={{ fontFamily: SFT, fontSize: 13, color: 'var(--text)', flex: 1, ...LIGA }}>{folder.name}</span>
                    <span style={{ fontFamily: SFT, fontSize: 11, color: 'var(--text-disabled)', flexShrink: 0, ...LIGA }}>{folder.itemCount}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Confirm action row */}
          {(isConfirming || pendingFolders.length > 0) && !isSelecting && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button onClick={handleCancel} style={hdrBtn}>Cancel</button>
              <button onClick={handleSync} style={primaryBtn}>Sync</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── synced ───────────────────────────────────────────────────────────────────
  if (cardState === 'synced') {
    return (
      <div style={cardWrap}>
        <div style={iconCol}><Icon size={20}/></div>
        <div style={rightCol}>
          {titleBlock}

          {/* "Add more" input trigger */}
          <div style={{ position: 'relative' }}>
            <div
              ref={inputRef}
              onClick={handleInputClick}
              style={{
                minHeight: 36, padding: '0 8px',
                border: '1px solid var(--border)', borderRadius: 6, cursor: 'text',
                display: 'flex', alignItems: 'center',
              }}
            >
              <span style={{ fontFamily: SFT, fontSize: 13, color: 'var(--text-disabled)', ...LIGA }}>
                Add folders to sync…
              </span>
            </div>
          </div>

          {/* Synced folder rows */}
          <div>
            {syncedFolders.map(folder => (
              <div
                key={folder.id}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 0', borderBottom: '1px solid var(--border)',
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4,
                    background: 'var(--background-medium)', borderRadius: 4,
                    padding: '2px 8px 2px 6px', marginBottom: 4,
                  }}>
                    <Icon size={12}/>
                    <span style={{ fontFamily: SFT, fontSize: 12, color: 'var(--text)', ...LIGA }}>{folder.name}</span>
                  </div>
                  <p style={{ margin: 0, fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA }}>
                    {folder.articleCount} articles • last synced 1 min ago
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                  <span style={{
                    fontSize: 12, fontFamily: SFT, ...LIGA,
                    background: '#E6F4EA', color: '#1E8A2E',
                    borderRadius: 4, padding: '2px 6px',
                  }}>Synced</span>
                  <button style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, color: 'var(--text-weak)', display: 'flex' }}>
                    <DotsIcon/>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Still-open typeahead when user clicks "add more" from synced state */}
          {cardState === 'selecting' && (
            <div
              ref={dropdownRef}
              style={{
                position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0,
                background: 'white', border: '1px solid var(--border)',
                borderRadius: 4, boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                zIndex: 50, padding: '4px 0',
              }}
            >
              {filteredFolders.map((folder, idx) => (
                <button
                  key={folder.id}
                  onMouseDown={e => { e.preventDefault(); handleFolderSelect(folder); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    width: '100%', height: 36, padding: '0 12px',
                    border: 'none', background: 'transparent', cursor: 'pointer',
                    textAlign: 'left',
                    borderLeft: idx === 0 ? '3px solid var(--selected-background-strong)' : '3px solid transparent',
                  }}
                >
                  <Icon size={14}/>
                  <span style={{ fontFamily: SFT, fontSize: 13, color: 'var(--text)', flex: 1, ...LIGA }}>{folder.name}</span>
                  <span style={{ fontFamily: SFT, fontSize: 11, color: 'var(--text-disabled)', flexShrink: 0, ...LIGA }}>{folder.itemCount}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}
