// ─── JumpstartModal ─────────────────────────────────────────────────────────
// GA-only "Jumpstart from ticket history" flow. Two phases:
//   1. upload    — drag/drop or browse a ticket-history export (mocked; we only
//                  capture the file name, nothing is parsed).
//   2. analyzing — a staged progress checklist (~3s) that auto-advances, then
//                  calls onComplete() so the caller can route to Suggestions.

import { useState, useEffect, useRef } from 'react';
import Modal, { ModalButton } from './ui/Modal';
import { SFT, LIGA } from '../constants/typography';

const ANALYSIS_STEPS = [
  'Reading ticket history',
  'Clustering common topics',
  'Drafting article suggestions',
];

const STEP_MS = 900;

function UploadIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.5 9.5a3.5 3.5 0 0 1 .5 6.96" />
      <path d="M12 13v6M9.5 15.5L12 13l2.5 2.5" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 1.5H4.5A1.5 1.5 0 0 0 3 3v10a1.5 1.5 0 0 0 1.5 1.5h7A1.5 1.5 0 0 0 13 13V5.5z" />
      <path d="M9 1.5V5.5h4" />
    </svg>
  );
}

function StepSpinner() {
  return (
    <svg className="animate-spin" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="var(--border-strong)" strokeWidth="2" fill="none" />
      <path d="M8 2a6 6 0 0 1 6 6" stroke="var(--selected-background-strong)" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function StepCheck() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="var(--success-background)" />
      <path d="M5 8.2l2 2L11 6" stroke="var(--success-text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StepPending() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.25" stroke="var(--border)" strokeWidth="1.5" />
    </svg>
  );
}

export default function JumpstartModal({ open, onClose, onComplete }) {
  const [phase, setPhase] = useState('upload');
  const [fileName, setFileName] = useState('');
  const [stepIndex, setStepIndex] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  // Reset to the initial state whenever the modal is (re)opened.
  useEffect(() => {
    if (open) {
      setPhase('upload');
      setFileName('');
      setStepIndex(0);
      setDragOver(false);
    }
  }, [open]);

  // Drive the staged analysis once we enter the analyzing phase.
  useEffect(() => {
    if (phase !== 'analyzing') return;
    let cancelled = false;
    const timers = [];
    for (let i = 1; i <= ANALYSIS_STEPS.length; i++) {
      timers.push(setTimeout(() => {
        if (cancelled) return;
        if (i < ANALYSIS_STEPS.length) setStepIndex(i);
        else onComplete?.();
      }, STEP_MS * i));
    }
    return () => { cancelled = true; timers.forEach(clearTimeout); };
  }, [phase, onComplete]);

  function handleFiles(files) {
    const f = files && files[0];
    if (f) setFileName(f.name);
  }

  const analyzing = phase === 'analyzing';

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Jumpstart from ticket history"
      size="md"
      closeOnBackdrop={!analyzing}
      hideClose={analyzing}
      footer={analyzing ? null : (
        <>
          <ModalButton variant="secondary" onClick={onClose}>Cancel</ModalButton>
          <ModalButton variant="primary" disabled={!fileName} onClick={() => setPhase('analyzing')}>
            Analyze
          </ModalButton>
        </>
      )}
    >
      {analyzing ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '4px 0' }}>
          <p style={{ margin: '0 0 12px', fontFamily: SFT, fontSize: 14, lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--text-weak)', ...LIGA }}>
            Analyzing your ticket history to find knowledge gaps. This will only take a moment.
          </p>
          {ANALYSIS_STEPS.map((label, i) => {
            const state = i < stepIndex ? 'done' : i === stepIndex ? 'active' : 'pending';
            return (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0' }}>
                <span style={{ display: 'flex', flexShrink: 0 }}>
                  {state === 'done' ? <StepCheck /> : state === 'active' ? <StepSpinner /> : <StepPending />}
                </span>
                <span style={{
                  fontFamily: SFT, fontSize: 14, lineHeight: '20px', letterSpacing: '-0.15px', ...LIGA,
                  color: state === 'pending' ? 'var(--text-disabled)' : 'var(--text)',
                  fontWeight: state === 'active' ? 500 : 400,
                }}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p style={{ margin: 0, fontFamily: SFT, fontSize: 14, lineHeight: '22px', letterSpacing: '-0.15px', color: 'var(--text-weak)', ...LIGA }}>
            Upload an export of your past tickets from another ITSM tool. Service AI will analyze
            resolved requests and suggest knowledge base articles to create.
          </p>

          <div
            onClick={() => inputRef.current?.click()}
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); handleFiles(e.dataTransfer.files); }}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: 8, padding: '32px 24px', textAlign: 'center', cursor: 'pointer',
              border: `1.5px dashed ${dragOver ? 'var(--selected-background-strong)' : 'var(--border-strong)'}`,
              borderRadius: 8,
              background: dragOver ? 'var(--selected-background)' : 'var(--background-weak)',
              transition: 'border-color 0.1s, background 0.1s',
            }}
          >
            <span style={{ display: 'flex', color: 'var(--text-weak)' }}><UploadIcon /></span>
            <p style={{ margin: 0, fontFamily: SFT, fontSize: 14, fontWeight: 500, lineHeight: '20px', letterSpacing: '-0.15px', color: 'var(--text)', ...LIGA }}>
              Drag a ticket export here, or <span style={{ color: 'var(--selected-text-strong)' }}>browse</span>
            </p>
            <p style={{ margin: 0, fontFamily: SFT, fontSize: 12, lineHeight: '18px', color: 'var(--text-disabled)', ...LIGA }}>
              Supports CSV and JSON exports from ServiceNow, Zendesk, Jira Service Management, and more
            </p>
            <input
              ref={inputRef}
              type="file"
              accept=".csv,.json"
              style={{ display: 'none' }}
              onChange={e => handleFiles(e.target.files)}
            />
          </div>

          {fileName && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 12px', borderRadius: 6,
              border: '1px solid var(--border)', background: 'var(--surface)',
            }}>
              <span style={{ display: 'flex', color: 'var(--icon)' }}><FileIcon /></span>
              <span style={{ flex: 1, minWidth: 0, fontFamily: SFT, fontSize: 13, lineHeight: '18px', color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', ...LIGA }}>
                {fileName}
              </span>
              <button
                type="button"
                onClick={e => { e.stopPropagation(); setFileName(''); if (inputRef.current) inputRef.current.value = ''; }}
                aria-label="Remove file"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: 22, height: 22, flexShrink: 0,
                  border: 'none', borderRadius: 4, cursor: 'pointer',
                  background: 'transparent', color: 'var(--text-disabled)',
                }}
              >
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 3l10 10M13 3L3 13" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
