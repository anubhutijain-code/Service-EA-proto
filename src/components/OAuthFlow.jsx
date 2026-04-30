import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import GoogleDriveIcon from './ui/GoogleDriveIcon';
import SharePointIcon from './ui/SharePointIcon';
import { GOOGLE_ACCOUNTS } from '../data/knowledgeBase';
import { SFT, SFD, LIGA } from '../constants/typography';

function AsanaLogo() {
  return (
    <svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
      <circle cx="16" cy="9" r="6.5" fill="#F06A6A"/>
      <circle cx="6.5" cy="22.5" r="6.5" fill="#F06A6A"/>
      <circle cx="25.5" cy="22.5" r="6.5" fill="#F06A6A"/>
    </svg>
  );
}

function SpinnerCircle() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" style={{ animation: 'spin 1s linear infinite', flexShrink: 0 }}>
      <circle cx="10" cy="10" r="7" stroke="var(--border-strong)" strokeWidth="2" fill="none"/>
      <path d="M10 3A7 7 0 0 1 17 10" stroke="var(--selected-background-strong)" strokeWidth="2" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

function ConnectIllustration({ appType }) {
  return (
    <svg viewBox="0 0 340 200" width="340" height="200" fill="none" aria-hidden="true">
      {/* Plants left */}
      <ellipse cx="28" cy="185" rx="20" ry="8" fill="#D4EDDA" opacity="0.6"/>
      <path d="M28 185 C28 160 15 145 18 130" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <ellipse cx="18" cy="130" rx="12" ry="8" fill="#66BB6A" transform="rotate(-20 18 130)"/>
      <path d="M28 175 C28 155 38 145 35 132" stroke="#4CAF50" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <ellipse cx="35" cy="132" rx="10" ry="6" fill="#81C784" transform="rotate(15 35 132)"/>

      {/* Plants right */}
      <ellipse cx="312" cy="185" rx="20" ry="8" fill="#D4EDDA" opacity="0.6"/>
      <path d="M312 185 C312 158 325 143 322 128" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" fill="none"/>
      <ellipse cx="322" cy="128" rx="12" ry="8" fill="#66BB6A" transform="rotate(20 322 128)"/>
      <path d="M312 175 C312 153 300 143 303 130" stroke="#4CAF50" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <ellipse cx="303" cy="130" rx="10" ry="6" fill="#81C784" transform="rotate(-15 303 130)"/>

      {/* Desk surface */}
      <rect x="55" y="162" width="230" height="8" rx="2" fill="#E8EAF0"/>
      {/* Monitor stand */}
      <rect x="155" y="162" width="30" height="14" rx="2" fill="#D0D4E0"/>
      <rect x="145" y="174" width="50" height="5" rx="2" fill="#C8CCD8"/>

      {/* Monitor */}
      <rect x="75" y="40" width="190" height="125" rx="10" fill="#2C2E3A"/>
      <rect x="82" y="48" width="176" height="108" rx="6" fill="#1A1C27"/>

      {/* Screen content */}
      <circle cx="128" cy="96" r="22" fill="#F06A6A" opacity="0.9"/>
      <circle cx="128" cy="88" r="8" fill="white" opacity="0.9"/>
      <circle cx="118" cy="108" r="6" fill="white" opacity="0.9"/>
      <circle cx="128" cy="108" r="6" fill="white" opacity="0.9"/>
      <circle cx="138" cy="108" r="6" fill="white" opacity="0.9"/>

      {/* Arrows */}
      <path d="M160 92 L170 88 L180 92" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.7"/>
      <path d="M160 104 L170 108 L180 104" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.7"/>

      {/* App icon area */}
      <circle cx="205" cy="96" r="22" fill="white" opacity="0.12"/>
      <g transform="translate(193, 84)">
        {appType === 'google-drive'
          ? <GoogleDriveIcon size={24} />
          : <SharePointIcon size={24} />}
      </g>

      {/* Coral semicircle base */}
      <path d="M75 165 Q170 148 265 165" stroke="#F06A6A" strokeWidth="3" fill="none" opacity="0.3"/>
    </svg>
  );
}

function FingerprintIllustration() {
  return (
    <svg viewBox="0 0 120 120" width="120" height="120" fill="none" aria-hidden="true">
      {[38, 30, 22, 14, 6].map((r, i) => (
        <path
          key={r}
          d={`M${60 - r} 60 A${r} ${r} 0 0 1 ${60 + r} 60`}
          stroke="#F06A6A"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity={1 - i * 0.12}
        />
      ))}
      {/* Person silhouette */}
      <circle cx="60" cy="52" r="7" fill="#F06A6A"/>
      <path d="M48 68 Q60 62 72 68" stroke="#F06A6A" strokeWidth="3" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

function GoogleGWordmark() {
  return (
    <svg viewBox="0 0 74 24" width="74" height="24" aria-label="Google" fill="none">
      <text fontFamily="Arial, sans-serif" fontSize="22" fontWeight="400" fill="#5F6368" x="0" y="20">Google</text>
    </svg>
  );
}

export default function OAuthFlow({ appType, open, onComplete, onCancel }) {
  const [step, setStep] = useState(1);

  const appName = appType === 'google-drive' ? 'Google Drive' : 'Microsoft SharePoint';

  useEffect(() => {
    if (open) setStep(1);
  }, [open]);

  // Auto-advance from step 2 after 2s
  useEffect(() => {
    if (!open || step !== 2) return;
    const t = setTimeout(() => setStep(3), 2000);
    return () => clearTimeout(t);
  }, [open, step]);

  useEffect(() => {
    if (!open) return;
    function onKey(e) { if (e.key === 'Escape') onCancel(); }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;

  const overlay = {
    position: 'fixed', inset: 0, zIndex: 10001,
    background: 'white', display: 'flex', flexDirection: 'column',
  };

  // Shared header
  function Header({ stepNum, totalSteps }) {
    return (
      <div style={{
        flexShrink: 0, height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 24px', borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ width: 80 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <AsanaLogo />
          <span style={{ fontFamily: SFT, fontSize: 16, color: 'var(--text-weak)', ...LIGA }}>+</span>
          {appType === 'google-drive' ? <GoogleDriveIcon size={24}/> : <SharePointIcon size={24}/>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, width: 80, justifyContent: 'flex-end' }}>
          <span style={{ fontFamily: SFT, fontSize: 13, color: 'var(--text-weak)', ...LIGA }}>
            Step {stepNum} of {totalSteps}
          </span>
          <button
            onClick={onCancel}
            style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 4, display: 'flex', color: 'var(--text-weak)' }}
            aria-label="Close"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
              <path d="M12.7 3.3a1 1 0 0 0-1.4 0L8 6.6 4.7 3.3a1 1 0 0 0-1.4 1.4L6.6 8 3.3 11.3a1 1 0 1 0 1.4 1.4L8 9.4l3.3 3.3a1 1 0 0 0 1.4-1.4L9.4 8l3.3-3.3a1 1 0 0 0 0-1.4z"/>
            </svg>
          </button>
        </div>
      </div>
    );
  }

  const cardStyle = {
    background: 'white', borderRadius: 12,
    border: '1px solid var(--border)',
    padding: 32, maxWidth: 560, width: '100%',
    display: 'flex', flexDirection: 'column', gap: 24,
    boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
  };

  const bodyWrap = {
    flex: 1, overflowY: 'auto',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: 32,
  };

  const primaryBtn = {
    height: 36, padding: '0 20px', borderRadius: 6, cursor: 'pointer',
    fontFamily: SFT, fontSize: 14, fontWeight: 500, ...LIGA,
    border: 'none', background: 'var(--selected-background-strong)',
    color: 'var(--selected-text-strong)',
  };

  const secondaryBtn = {
    height: 36, padding: '0 20px', borderRadius: 6, cursor: 'pointer',
    fontFamily: SFT, fontSize: 14, fontWeight: 500, ...LIGA,
    border: '1px solid var(--border)', background: 'white', color: 'var(--text)',
  };

  // ── Screen 1: Connect ────────────────────────────────────────────────────────
  if (step === 1) {
    return createPortal(
      <div style={overlay}>
        <Header stepNum={1} totalSteps={3} />
        <div style={bodyWrap}>
          <div style={cardStyle}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <h2 style={{ margin: 0, fontFamily: SFD, fontSize: 24, fontWeight: 500, color: 'var(--text)', ...LIGA }}>
                Connect {appName} to Asana
              </h2>
              <p style={{ margin: 0, fontFamily: SFT, fontSize: 14, color: 'var(--text-weak)', ...LIGA }}>
                Please connect to {appName} to use this app.
              </p>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <ConnectIllustration appType={appType} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
              <button onClick={() => setStep(2)} style={primaryBtn}>
                Connect to {appName}
              </button>
              <p style={{ margin: 0, fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', lineHeight: '18px', ...LIGA }}>
                By connecting, you agree to Asana's{' '}
                <span style={{ color: 'var(--selected-background-strong)', cursor: 'pointer' }}>privacy policy</span>
                {' '}and authorize the {appName} app to access your tasks, projects, and workspaces.
              </p>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  }

  // ── Screen 2: Authenticating ─────────────────────────────────────────────────
  if (step === 2) {
    return createPortal(
      <div style={overlay}>
        <Header stepNum={2} totalSteps={3} />
        <div style={bodyWrap}>
          <div style={cardStyle}>
            <h2 style={{ margin: 0, fontFamily: SFD, fontSize: 24, fontWeight: 500, color: 'var(--text)', ...LIGA }}>
              Authenticating...
            </h2>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <FingerprintIllustration />
            </div>
            <p style={{ margin: 0, fontFamily: SFT, fontSize: 14, color: 'var(--text-weak)', lineHeight: '22px', ...LIGA }}>
              You'll be redirected in a few moments. Ensure your browser allows pop-ups to continue authentication.
              You can close this window once redirected.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <SpinnerCircle />
              <p style={{ margin: 0, fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA }}>
                Waiting for authorization. If nothing is happening,{' '}
                <span style={{ color: 'var(--selected-background-strong)', cursor: 'pointer' }} onClick={() => setStep(2)}>
                  try again
                </span>.
              </p>
            </div>
          </div>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>,
      document.body
    );
  }

  // ── Screen 3: Asana grant permission ─────────────────────────────────────────
  if (step === 3) {
    return createPortal(
      <div style={overlay}>
        <Header stepNum={3} totalSteps={3} />
        <div style={bodyWrap}>
          <div style={{ ...cardStyle, gap: 20 }}>
            <h2 style={{ margin: 0, fontFamily: SFD, fontSize: 24, fontWeight: 500, color: 'var(--text)', ...LIGA }}>
              Grant permission
            </h2>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <AsanaLogo />
              <p style={{ margin: 0, fontFamily: SFT, fontSize: 14, color: 'var(--text)', lineHeight: '22px', ...LIGA }}>
                <strong>{appName}</strong> is requesting permission to use Asana Connect to access your Asana account.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <p style={{ margin: 0, fontFamily: SFT, fontSize: 14, color: 'var(--text)', ...LIGA }}>
                If you authorize <strong>{appName}</strong>, you will give it permission to:
              </p>
              <ul style={{ margin: 0, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[
                  'Access your name and email address.',
                  'Access your tasks, projects, and workspaces.',
                  'Create and modify tasks, projects, and comments on your behalf.',
                  'Display external data on Asana tasks. Anyone with access to these tasks can see this data.',
                ].map(item => (
                  <li key={item} style={{ fontFamily: SFT, fontSize: 13, color: 'var(--text-weak)', lineHeight: '20px', ...LIGA }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button onClick={onCancel} style={secondaryBtn}>Deny</button>
              <button onClick={() => setStep(appType === 'google-drive' ? 4 : 5)} style={primaryBtn}>Allow</button>
            </div>
            <p style={{ margin: 0, fontFamily: SFT, fontSize: 12, color: 'var(--text-weak)', ...LIGA }}>
              Logged in as hanyugong@asana.com{' '}
              <span style={{ color: 'var(--selected-background-strong)', cursor: 'pointer' }}>(Not you?)</span>
            </p>
          </div>
        </div>
      </div>,
      document.body
    );
  }

  // ── Screen 4: Google account picker ──────────────────────────────────────────
  if (step === 4) {
    return createPortal(
      <div style={overlay}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 0 }}>
          <div style={{
            background: 'white', borderRadius: 8, border: '1px solid #DADCE0',
            width: 400, overflow: 'hidden',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          }}>
            {/* Google header */}
            <div style={{ padding: '32px 0 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <svg viewBox="0 0 74 24" width="74" height="24" aria-label="Google">
                <text fontFamily="Arial, sans-serif" fontSize="22" fontWeight="400" fill="#5F6368" x="0" y="20">Google</text>
              </svg>
              <p style={{ margin: 0, fontFamily: 'Roboto, Arial, sans-serif', fontSize: 16, fontWeight: 400, color: '#202124', textAlign: 'center', padding: '0 32px', ...LIGA }}>
                Choose an account to continue to Asana
              </p>
            </div>

            <div style={{ borderTop: '1px solid #E8EAED' }}>
              {GOOGLE_ACCOUNTS.map(acc => (
                <button
                  key={acc.id}
                  onClick={() => setStep(5)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 16,
                    width: '100%', padding: '12px 24px',
                    border: 'none', background: 'white', cursor: 'pointer',
                    borderBottom: '1px solid #E8EAED', textAlign: 'left',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#F8F9FA'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'white'; }}
                >
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: acc.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <span style={{ fontFamily: 'Roboto, Arial, sans-serif', fontSize: 16, fontWeight: 500, color: 'white' }}>
                      {acc.initials}
                    </span>
                  </div>
                  <div>
                    <p style={{ margin: 0, fontFamily: 'Roboto, Arial, sans-serif', fontSize: 14, color: '#202124' }}>{acc.name}</p>
                    <p style={{ margin: 0, fontFamily: 'Roboto, Arial, sans-serif', fontSize: 13, color: '#5F6368' }}>{acc.email}</p>
                  </div>
                </button>
              ))}
              <button
                style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  width: '100%', padding: '12px 24px',
                  border: 'none', background: 'white', cursor: 'pointer', textAlign: 'left',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#F8F9FA'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'white'; }}
              >
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', background: '#E8EAED',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="#5F6368">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
                  </svg>
                </div>
                <p style={{ margin: 0, fontFamily: 'Roboto, Arial, sans-serif', fontSize: 14, color: '#202124' }}>Use another account</p>
              </button>
            </div>

            <div style={{ padding: '16px 24px', borderTop: '1px solid #E8EAED', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Roboto, Arial, sans-serif', fontSize: 11, color: '#5F6368' }}>Privacy Policy</span>
              <span style={{ fontFamily: 'Roboto, Arial, sans-serif', fontSize: 11, color: '#5F6368' }}>Terms of Service</span>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  }

  // ── Screen 5: App permissions ─────────────────────────────────────────────────
  if (step === 5) {
    const isGoogle = appType === 'google-drive';
    const accountEmail = 'hanyugong@gmail.com';

    return createPortal(
      <div style={overlay}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{
            background: 'white', borderRadius: 8, border: '1px solid #DADCE0',
            width: 400, overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          }}>
            <div style={{ padding: '32px 32px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              {isGoogle
                ? <svg viewBox="0 0 74 24" width="74" height="24" aria-label="Google"><text fontFamily="Arial, sans-serif" fontSize="22" fontWeight="400" fill="#5F6368" x="0" y="20">Google</text></svg>
                : <div style={{ fontFamily: 'Segoe UI, sans-serif', fontSize: 20, fontWeight: 600, color: '#005A9E' }}>Microsoft</div>
              }
              <p style={{ margin: 0, fontFamily: 'Roboto, Arial, sans-serif', fontSize: 16, fontWeight: 500, color: '#202124', textAlign: 'center' }}>
                Asana wants access to your {isGoogle ? 'Google' : 'Microsoft'} Account
              </p>
              <p style={{ margin: 0, fontFamily: 'Roboto, Arial, sans-serif', fontSize: 13, color: '#5F6368' }}>
                {accountEmail}
              </p>
            </div>

            <div style={{ padding: '8px 32px', borderTop: '1px solid #E8EAED', borderBottom: '1px solid #E8EAED' }}>
              {(isGoogle ? [
                {
                  icon: <GoogleDriveIcon size={20}/>,
                  text: 'See, edit, create, and delete all of your Google Drive files',
                },
                {
                  icon: (
                    <svg viewBox="0 0 20 20" width="20" height="20" fill="#5F6368">
                      <path d="M10 1a9 9 0 1 0 0 18A9 9 0 0 0 10 1zm0 16a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm.5-11H9v5.5l4.5 2.7.75-1.23L10.5 11V6z"/>
                    </svg>
                  ),
                  text: 'View the activity record of files in your Google Drive',
                },
              ] : [
                {
                  icon: <SharePointIcon size={20}/>,
                  text: 'Read and write access to all SharePoint sites and files',
                },
                {
                  icon: (
                    <svg viewBox="0 0 20 20" width="20" height="20" fill="#5F6368">
                      <path d="M10 2a8 8 0 1 0 0 16A8 8 0 0 0 10 2zm1 11H9V9h2v4zm0-6H9V5h2v2z"/>
                    </svg>
                  ),
                  text: 'Sign you in and read your profile',
                },
              ]).map(({ icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 0' }}>
                  <div style={{ flexShrink: 0, marginTop: 1 }}>{icon}</div>
                  <p style={{ margin: 0, fontFamily: 'Roboto, Arial, sans-serif', fontSize: 13, color: '#202124', lineHeight: '20px' }}>{text}</p>
                </div>
              ))}
            </div>

            <div style={{ padding: '16px 32px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p style={{ margin: 0, fontFamily: 'Roboto, Arial, sans-serif', fontSize: 12, color: '#5F6368', lineHeight: '18px' }}>
                Make sure you trust Asana. You may be sharing sensitive info with this site or app.
              </p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button onClick={onCancel} style={{
                  height: 36, padding: '0 20px', borderRadius: 4, cursor: 'pointer',
                  fontFamily: 'Roboto, Arial, sans-serif', fontSize: 14,
                  border: '1px solid #DADCE0', background: 'white', color: '#1A73E8',
                }}>
                  Cancel
                </button>
                <button onClick={onComplete} style={{
                  height: 36, padding: '0 20px', borderRadius: 4, cursor: 'pointer',
                  fontFamily: 'Roboto, Arial, sans-serif', fontSize: 14,
                  border: 'none', background: '#1A73E8', color: 'white',
                }}>
                  Allow
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  }

  return null;
}
