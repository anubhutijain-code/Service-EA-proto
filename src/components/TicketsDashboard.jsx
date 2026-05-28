import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVersion } from '../contexts/VersionContext';
import Pill from './Pill';
import StatCard from './StatCard';
import { STATS, TABS, filterTickets, HR_TICKETS } from '../data/tickets';
import { useTickets } from '../store/useTickets';
import { useAppStore } from '../store/AppStore';
import TicketDetailView from './TicketDetailView';
import FilterPanel, { applyFilters } from './ui/FilterPanel';
import { SFT, SFM, LIGA } from '../constants/typography';
import { StatusIcon, SlaIcon, SlaCell, PriorityPill, PersonCell, typoTicketNo, typoName, typoPriority, typoStatus, typoUpdated } from './ui/TicketCells';
import TicketMoreMenu from './ui/TicketMoreMenu';

// ─── Icon paths ───────────────────────────────────────────────────────────────
const TICKET_ICON_PATH = "M10.2427 9.56012C10.2427 9.84512 10.0227 10.0801 9.74766 10.0801C9.61266 10.0801 9.48766 10.0201 9.39766 9.93012C9.30766 9.84012 9.25266 9.70512 9.25266 9.56512V9.01512C9.25266 8.73012 9.47266 8.49512 9.74766 8.49512C10.0227 8.49512 10.2427 8.72512 10.2427 9.01512V9.56512V9.56012ZM10.2427 6.44012C10.2427 6.15512 10.0227 5.92012 9.74766 5.92012C9.47266 5.92012 9.25266 6.15012 9.25266 6.44012V6.99012C9.25266 7.13512 9.30766 7.26512 9.39766 7.35512C9.48766 7.44512 9.61266 7.50512 9.74766 7.50512C10.0227 7.50512 10.2427 7.27512 10.2427 6.98512V6.43512V6.44012ZM14.0077 13.0001H1.98768C1.71268 13.0001 1.46768 12.8851 1.28768 12.6951C1.10768 12.5051 0.997681 12.2501 0.997681 11.9601V10.1551C0.997681 9.94512 1.11768 9.75512 1.30768 9.67512C1.96268 9.39512 2.38768 8.73512 2.38768 7.99512C2.38768 7.25512 1.96768 6.60012 1.30768 6.31512C1.12268 6.23512 0.997681 6.04512 0.997681 5.83512V4.03012C0.997681 3.46012 1.44268 2.99512 1.98768 2.99512H14.0077C14.5527 2.99512 14.9977 3.46012 14.9977 4.03012V5.83512C14.9977 6.04512 14.8777 6.23512 14.6877 6.31512C14.0327 6.59512 13.6077 7.25512 13.6077 7.99512C13.6077 8.73512 14.0327 9.39512 14.6877 9.67512C14.8727 9.75512 14.9927 9.94512 14.9977 10.1551V11.9601C14.9977 12.5301 14.5527 12.9951 14.0077 12.9951V13.0001ZM14.0077 11.9651V10.5001C13.1577 10.0001 12.6177 9.04512 12.6227 8.00012C12.6227 6.95512 13.1477 6.00012 13.9977 5.50012V4.00012H10.2377V4.70012C10.2377 4.98512 10.0177 5.22012 9.74266 5.22012C9.60766 5.22012 9.48266 5.16012 9.39266 5.07012C9.30266 4.98012 9.24766 4.84512 9.24766 4.70512V4.00012H1.9934L1.99768 5.50012C2.84768 6.00012 3.37268 6.96012 3.36768 8.00512C3.36768 9.05012 2.84768 10.0001 1.99768 10.5001V12.0001H9.24766V11.3051C9.24766 11.0201 9.46766 10.7851 9.74266 10.7851C10.0177 10.7851 10.2377 11.0151 10.2377 11.3051V12.0001H14.0077V11.9651Z";
const SETTINGS_ICON_PATH = "M10.4995 8H4.94701C4.8314 7.43595 4.52482 6.92903 4.07897 6.5647C3.63313 6.20037 3.07528 6.00093 2.49951 6C1.12101 6 -0.000488281 7.1215 -0.000488281 8.5C-0.000488281 9.8785 1.12101 11 2.49951 11C3.07528 10.9991 3.63313 10.7996 4.07897 10.4353C4.52482 10.071 4.8314 9.56405 4.94701 9H10.4995C10.6321 9 10.7593 8.94732 10.8531 8.85355C10.9468 8.75979 10.9995 8.63261 10.9995 8.5C10.9995 8.36739 10.9468 8.24021 10.8531 8.14645C10.7593 8.05268 10.6321 8 10.4995 8ZM2.49951 10C1.67251 10 0.999512 9.327 0.999512 8.5C0.999512 7.673 1.67251 7 2.49951 7C3.32651 7 3.99951 7.673 3.99951 8.5C3.99951 9.327 3.32651 10 2.49951 10ZM9.49951 1C8.92374 1.00093 8.3659 1.20037 7.92005 1.5647C7.4742 1.92903 7.16763 2.43595 7.05201 3H1.49951C1.3669 3 1.23973 3.05268 1.14596 3.14645C1.05219 3.24021 0.999512 3.36739 0.999512 3.5C0.999512 3.63261 1.05219 3.75979 1.14596 3.85355C1.23973 3.94732 1.3669 4 1.49951 4H7.05201C7.16763 4.56405 7.4742 5.07097 7.92005 5.4353C8.3659 5.79963 8.92374 5.99907 9.49951 6C10.878 6 11.9995 4.8785 11.9995 3.5C11.9995 2.1215 10.878 1 9.49951 1ZM9.49951 5C8.67251 5 7.99951 4.327 7.99951 3.5C7.99951 2.673 8.67251 2 9.49951 2C10.3265 2 10.9995 2.673 10.9995 3.5C10.9995 4.327 10.3265 5 9.49951 5Z";
const IT_FACEPILE = [{ i: 'ML', bg: '#79ABFF' }, { i: 'JK', bg: '#E8817D' }, { i: 'PS', bg: '#6FC991' }];

// ─── Filter config ────────────────────────────────────────────────────────────
const TICKET_FIELDS = [
  { id: 'status',   label: 'Status',   type: 'select', options: ['Not started', 'In Progress', 'On hold', 'Resolved', 'Closed'] },
  { id: 'priority', label: 'Priority', type: 'select', options: ['Critical', 'High', 'Medium', 'Low'] },
  { id: 'category', label: 'Category', type: 'select', options: ['Access Management', 'Hardware', 'Software', 'Network', 'Other'] },
  { id: 'assignee', label: 'Assignee', type: 'text' },
];

const TICKET_QUICK_FILTERS = [
  { id: 'open',     label: 'Open tickets', rules: [{ field: 'status', op: 'is not', value: 'Resolved' }] },
  { id: 'critical', label: 'Critical',     rules: [{ field: 'priority', op: 'is', value: 'Critical' }] },
  { id: 'unassigned', label: 'Unassigned', rules: [{ field: 'assignee', op: 'is', value: '' }] },
];

const TICKET_ACCESSORS = {
  status:   t => t.status,
  priority: t => t.priority,
  category: t => t.category,
  assignee: t => t.assignee?.name ?? '',
};

// ─── Icons ────────────────────────────────────────────────────────────────────

function MoreIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M16,13c1.7,0,3,1.3,3,3s-1.3,3-3,3s-3-1.3-3-3S14.3,13,16,13z
               M3,13c1.7,0,3,1.3,3,3s-1.3,3-3,3s-3-1.3-3-3S1.3,13,3,13z
               M29,13c1.7,0,3,1.3,3,3s-1.3,3-3,3s-3-1.3-3-3S27.3,13,29,13z" />
    </svg>
  );
}

function SearchInputIcon() {
  return (
    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="var(--text-disabled)" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="7" cy="7" r="5" />
      <path d="M12 12l-2.5-2.5" />
    </svg>
  );
}

function SortIcon() {
  return (
    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6l4-4 4 4M12 10l-4 4-4-4" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 16 16" className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="12" height="11" rx="1.5" />
      <path d="M2 7h12M5 1v4M11 1v4" />
    </svg>
  );
}

function ImageAttachmentIcon() {
  return (
    <svg viewBox="0 0 16 16" className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="1" y="3" width="14" height="10" rx="1.5" />
      <circle cx="5.5" cy="7" r="1.5" />
      <path d="M1 11l4-4 3 3 2-2 5 4.5" />
    </svg>
  );
}

// ─── Status cell — uses existing Pill + StatusIcon ────────────────────────────

function StatusCell({ status }) {
  if (status === 'Routed') return <Pill icon={<StatusIcon status={status} />} label={status} bg="var(--priority-low-bg)" color="var(--priority-low-text)" />;
  return <Pill icon={<StatusIcon status={status} />} label={status} />;
}

// ─── Table ────────────────────────────────────────────────────────────────────
// Row widths:  120 + 300 + 130 + 175 + 155 + 101 + 165 + flex
// Frozen cols: sticky left-0 (120px) · sticky left-[120px] (300px)

const COL  = 'text-xs font-medium text-text-weak px-2 py-2 text-left whitespace-nowrap flex items-center';
const CELL = 'px-2 flex items-center';
const divStyle = { borderRight: '1px solid var(--border)' };

function TableHeader() {
  return (
    <div
      className="flex items-stretch w-full bg-[var(--surface)] sticky top-0 z-[2]"
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      <div className={`${COL} sticky left-0       bg-[var(--surface)] z-[3] w-[120px] shrink-0`} style={divStyle}>Ticket number</div>
      <div className={`${COL} sticky left-[120px] bg-[var(--surface)] z-[3] w-[300px] shrink-0`} style={divStyle}>Name</div>
      <div className={`${COL} w-[130px] shrink-0`} style={divStyle}>Priority</div>
      <div className={`${COL} w-[175px] shrink-0`} style={divStyle}>Status</div>
      <div className={`${COL} w-[155px] shrink-0`} style={divStyle}>Last updated</div>
      <div className={`${COL} w-[101px] shrink-0`} style={divStyle}>SLA</div>
      <div className={`${COL} w-[165px] shrink-0`} style={divStyle}>Assigned to</div>
      <div className={`${COL} flex-1 min-w-[165px]`}>Requested by</div>
    </div>
  );
}

function TableRow({ ticket, onClick, onMoreAction }) {
  return (
    <div
      onClick={onClick}
      className="group relative flex items-stretch w-full h-[64px] bg-background-weak hover:bg-background-medium transition-colors cursor-pointer"
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      <div className={`${CELL} sticky left-0       z-[1] bg-background-weak group-hover:bg-background-medium w-[120px] shrink-0 flex items-center`}
           style={{ ...divStyle, ...typoTicketNo }}>
        {ticket.id}
      </div>
      <div className={`${CELL} sticky left-[120px] z-[1] bg-background-weak group-hover:bg-background-medium w-[300px] shrink-0 flex flex-col justify-center`}
           style={divStyle}>
        <div className="flex flex-col gap-0.5 w-full min-w-0" style={typoName}>
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="truncate">{ticket.name}</span>
            {ticket.hasImage && (
              <span className="shrink-0 text-text-disabled"><ImageAttachmentIcon /></span>
            )}
          </div>
          <span className="flex items-center gap-1" style={{ fontSize: 12, color: 'var(--text-disabled)' }}>
            <CalendarIcon />
            {ticket.date}
          </span>
        </div>
      </div>
      <div className={`${CELL} w-[130px] shrink-0 flex items-center`} style={{ ...divStyle, ...typoPriority }}>
        <PriorityPill priority={ticket.priority} />
      </div>
      <div className={`${CELL} w-[175px] shrink-0 flex items-center`} style={{ ...divStyle, ...typoStatus }}>
        <StatusCell status={ticket.status} />
      </div>
      <div className={`${CELL} w-[155px] shrink-0 flex items-center`} style={{ ...divStyle, ...typoUpdated }}>
        {ticket.updated}
      </div>
      <div className={`${CELL} w-[101px] shrink-0 flex items-center`} style={divStyle}>
        <SlaCell sla={ticket.sla} slaType={ticket.slaType} />
      </div>
      <div className={`${CELL} w-[165px] shrink-0 overflow-hidden flex items-center`} style={divStyle}>
        <PersonCell person={ticket.assignee} />
      </div>
      <div className={`${CELL} flex-1 min-w-[165px] overflow-hidden`}>
        <PersonCell person={ticket.requester} />
      </div>
      {/* More button — floats over right side on row hover */}
      <div
        className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-[2]"
        onClick={e => e.stopPropagation()}
      >
        <TicketMoreMenu ticketId={ticket.id} onAction={onMoreAction} />
      </div>
    </div>
  );
}

// ─── TicketsDashboard ─────────────────────────────────────────────────────────
// Layout: flex-col h-full so the table area fills the remaining viewport.
// Stats + tabs + search are shrink-0 — always visible, never scroll away.
// Only the table rows scroll, inside a single overflow:auto container.
// That container is also the sticky context for the header and frozen cols.

export default function TicketsDashboard({ onRouteToHR = () => {}, onCreateHRTicket = () => {}, deepLinkTicketId = null, onDeepLinkHandled = () => {}, onURLBack = null, linkedHRTickets = {}, onLinkHRTicket = () => {}, onGoToLinkedHRTicket, initialTab = 'My Tickets' }) {
  const navigate = useNavigate();
  const { version } = useVersion();
  const { dispatch } = useAppStore();
  const tickets = useTickets();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);

  function handleMoreAction(actionId, ticketId) {
    if (actionId === 'mark_resolved') {
      dispatch({ type: 'UPDATE_TICKET', id: ticketId, patch: { status: 'Resolved', resolvedAt: Date.now() } });
    } else if (actionId === 'close_and_move') {
      dispatch({ type: 'UPDATE_TICKET', id: ticketId, patch: { status: 'Closed', resolvedAt: Date.now() } });
      navigate('/projects/it-escalations');
    }
  }

  // Auto-open a ticket navigated to from the HR ticket banner
  useEffect(() => {
    if (!deepLinkTicketId) return;
    if (!hideDetail) {
      const found = tickets.find(t => t.id === deepLinkTicketId);
      if (found) setSelectedTicket(found);
    }
    onDeepLinkHandled();
  }, [deepLinkTicketId]);

  // Routed tickets leave the IT queue entirely — they live in HR now
  const queueTickets = tickets.filter(t => t.status !== 'Routed');
  const rows = applyFilters(filterTickets(queueTickets, activeTab, search), filters, TICKET_ACCESSORS);

  function handleRouteComplete(ticket, chatSnapshot, notes) {
    dispatch({ type: 'UPDATE_TICKET', id: ticket.id, patch: { status: 'Routed', routedToHR: true } });
    const nextHRNum = HR_TICKETS.reduce((m, t) => Math.max(m, parseInt(t.id.split('-')[1], 10)), 0) + 1;
    const emp = ticket.submitter?.name ?? ticket.requester?.name ?? 'the employee';
    const org = ticket.submitter?.org ?? '';

    // ── Context note: what IT knows, passed to HR ──────────────────────────
    const contextLines = [`Routed from IT queue (${ticket.id}).`];
    if (ticket.aiSummary) contextLines.push('', ticket.aiSummary);
    if (notes?.trim())    contextLines.push('', `IT agent notes: ${notes.trim()}`);
    const contextNote = {
      type: 'inbound', name: 'HR Agent', time: 'just now',
      svgSrc: `${import.meta.env.BASE_URL}avatars/Teammate1.svg`,
      text: contextLines.join('\n'),
    };

    // ── Recommended next steps: category-specific ──────────────────────────
    const cat = (ticket.category ?? '').toLowerCase();
    let steps;
    if (cat === 'payroll') {
      steps = `1. Review ${emp}'s payroll records for the period in question and confirm whether the discrepancy is valid.\n2. If confirmed, process a corrected payment and notify ${emp} directly of the resolution.\n3. Update this ticket with the outcome so IT can close their linked case.`;
    } else if (cat === 'software access') {
      steps = `1. Confirm ${emp}'s current department and role in your HR system.\n2. Verify the department transfer is marked as complete (not pending) — this is what's blocking the licence sync.\n3. Once confirmed, reply here so IT can apply the correct licence immediately.\n4. Update this ticket with the outcome.`;
    } else {
      steps = `1. Review the context above and assess what HR action is required.\n2. Contact ${emp} directly if you need any further information.\n3. Take the appropriate action and update this ticket with the outcome.`;
    }
    const stepsNote = {
      type: 'inbound', name: 'HR Agent', time: 'just now',
      svgSrc: `${import.meta.env.BASE_URL}avatars/Teammate1.svg`,
      text: `Suggested next steps:\n\n${steps}`,
    };

    // ── HR-focused AI summary for the sidebar ─────────────────────────────
    let hrSummary;
    if (cat === 'payroll') {
      hrSummary = `${emp}${org ? ` (${org})` : ''} has reported a payroll discrepancy, routed from the IT help desk (${ticket.id}). HR to review records, confirm the discrepancy, and process a corrected payment if applicable.`;
    } else if (cat === 'software access') {
      hrSummary = `IT has routed a licence or access issue for ${emp}${org ? ` (${org})` : ''} that is blocked pending HR confirmation of a department transfer. Once HR marks the transfer as complete, IT can apply the fix immediately. Ref: ${ticket.id}.`;
    } else {
      hrSummary = `Case routed from IT queue (${ticket.id}) for HR resolution.${org ? ` Employee: ${emp}, ${org}.` : ''} See internal notes for full context and recommended next steps.`;
    }

    const hrTicket = {
      id: `HR-0${nextHRNum}`,
      date: 'Feb 24, 2026',
      name: ticket.name,
      issueType: ticket.category ?? 'General',
      priority: ticket.priority,
      status: 'Not started',
      updated: 'just now',
      sla: '2d',
      slaType: 'normal',
      assignee: null,
      employee: ticket.requester,
      requester: ticket.requester,
      submitter: ticket.submitter,
      category: ticket.category,
      aiSummary: hrSummary,
      // IT public chat becomes the collapsible "Prior conversation" block;
      // HR agents start with a clean public thread below it.
      initPublic: [],
      initTranscript: chatSnapshot.public,
      initInternal: [contextNote, stepsNote],
      routedFromId: ticket.id,
    };
    onLinkHRTicket(ticket.id, hrTicket);
    onRouteToHR(hrTicket);
  }

  function handleITStatusChange(newStatus) {
    if (!selectedTicket) return;
    const isResolved = newStatus === 'Resolved' || newStatus === 'Closed';
    dispatch({ type: 'UPDATE_TICKET', id: selectedTicket.id, patch: {
      status: newStatus,
      ...(isResolved ? { resolvedAt: Date.now() } : {}),
    }});
  }

  function handleCreateHRComplete(ticket, chatSnapshot, notes) {
    const base = HR_TICKETS.reduce((m, t) => Math.max(m, parseInt(t.id.split('-')[1], 10)), 0);
    const nextHRNum = base + Object.keys(linkedHRTickets).length + 1;
    const emp = ticket.submitter?.name ?? ticket.requester?.name ?? 'the employee';
    const org = ticket.submitter?.org ?? '';

    // ── Context note: what IT knows, passed to HR ──────────────────────────
    const contextLines = [`Referred from IT queue (${ticket.id}).`];
    if (ticket.aiSummary) contextLines.push('', ticket.aiSummary);
    if (notes.trim())     contextLines.push('', `IT agent notes: ${notes.trim()}`);
    const contextNote = {
      type: 'inbound', name: 'HR Agent', time: 'just now',
      svgSrc: `${import.meta.env.BASE_URL}avatars/Teammate1.svg`,
      text: contextLines.join('\n'),
    };

    // ── Recommended next steps: category-specific ──────────────────────────
    const cat = (ticket.category ?? '').toLowerCase();
    let steps;
    if (cat === 'payroll') {
      steps = `1. Review ${emp}'s payroll records for the period in question and confirm whether the discrepancy is valid.\n2. If confirmed, process a corrected payment and notify ${emp} directly of the resolution.\n3. Update this ticket with the outcome so IT can close their linked case.`;
    } else if (cat === 'software access') {
      steps = `1. Confirm ${emp}'s current department and role in your HR system.\n2. Verify the department transfer is marked as complete (not pending) — this is what's blocking the licence sync.\n3. Once confirmed, reply here so IT can apply the correct licence immediately.\n4. Update this ticket with the outcome.`;
    } else {
      steps = `1. Review the context above and assess what HR action is required.\n2. Contact ${emp} directly if you need any further information.\n3. Take the appropriate action and update this ticket with the outcome.`;
    }
    const stepsNote = {
      type: 'inbound', name: 'HR Agent', time: 'just now',
      svgSrc: `${import.meta.env.BASE_URL}avatars/Teammate1.svg`,
      text: `Suggested next steps:\n\n${steps}`,
    };

    // ── HR-focused AI summary for the sidebar ─────────────────────────────
    let hrSummary;
    if (cat === 'payroll') {
      hrSummary = `${emp}${org ? ` (${org})` : ''} has reported a payroll discrepancy, referred from the IT help desk (${ticket.id}). HR to review records, confirm the discrepancy, and process a corrected payment if applicable.`;
    } else if (cat === 'software access') {
      hrSummary = `IT has referred a licence or access issue for ${emp}${org ? ` (${org})` : ''} that is blocked pending HR confirmation of a department transfer. Once HR marks the transfer as complete, IT can apply the fix immediately. Ref: ${ticket.id}.`;
    } else {
      hrSummary = `Case referred from IT queue (${ticket.id}) for HR attention.${org ? ` Employee: ${emp}, ${org}.` : ''} See internal notes for full context and recommended next steps.`;
    }

    const hrTicket = {
      id: `HR-0${nextHRNum}`,
      date: 'Feb 24, 2026',
      name: ticket.name,
      issueType: ticket.category ?? 'General',
      priority: ticket.priority,
      status: 'Not started',
      updated: 'just now',
      sla: '2d',
      slaType: 'normal',
      assignee: null,
      employee: ticket.requester,
      requester: ticket.requester,
      submitter: ticket.submitter,
      category: ticket.category,
      aiSummary: hrSummary,
      initPublic: [],
      initTranscript: [],    // fresh ticket — no prior IT chat shown
      initInternal: [contextNote, stepsNote],
      linkedFromId: ticket.id,
    };
    onLinkHRTicket(ticket.id, hrTicket);
    onCreateHRTicket(hrTicket);
  }

  const hideDetail = version === 'ea' || version === 'ga';

  if (selectedTicket && !hideDetail) {
    return (
      <TicketDetailView
        ticket={selectedTicket}
        onBack={() => { setSelectedTicket(null); onURLBack?.(); }}
        onAddLinkedHRTicket={(hrTicket) => {
          onLinkHRTicket(selectedTicket.id, hrTicket);
          onCreateHRTicket(hrTicket);
        }}
        onRouteComplete={handleRouteComplete}
        onCreateHRTicket={handleCreateHRComplete}
        onITStatusChange={handleITStatusChange}
        hrLinkedTicket={linkedHRTickets[selectedTicket?.id] ?? null}
        onGoToLinkedHRTicket={onGoToLinkedHRTicket}
      />
    );
  }

  return (
    <div className="flex flex-col h-full overflow-hidden bg-background-weak">

      {/* ── Queue header + tabs + search — always visible ────────────────── */}
      <div className="shrink-0 px-6 pt-5">

        {/* Object header: title row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--background-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ color: 'var(--customization-blue-medium)' }}>
                <path d={TICKET_ICON_PATH} fill="currentColor" />
              </svg>
            </div>
            <h2 style={{ fontFamily: '"SF Pro Display"', fontSize: 20, fontWeight: 500, lineHeight: '28px', letterSpacing: '0.38px', color: 'var(--text)', margin: 0 }}>IT Ops - T1</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {IT_FACEPILE.map((a, idx) => (
                <div key={idx} style={{ width: 24, height: 24, borderRadius: '50%', background: a.bg, border: '1.5px solid var(--background-weak)', marginLeft: idx === 0 ? 0 : -6, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 3 - idx }}>
                  <span style={{ fontSize: 9, fontWeight: 600, color: 'white', lineHeight: 1 }}>{a.i}</span>
                </div>
              ))}
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--background-medium)', border: '1.5px solid var(--background-weak)', marginLeft: -6, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 0 }}>
                <span style={{ fontSize: 9, fontWeight: 600, color: 'var(--text-weak)', lineHeight: 1 }}>+5</span>
              </div>
            </div>
            <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
            <button type="button" style={{ display: 'flex', alignItems: 'center', gap: 6, height: 32, padding: '0 10px', borderRadius: 6, border: '1px solid var(--border)', background: 'transparent', cursor: 'pointer', fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>
              <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden="true" style={{ color: 'var(--icon)' }}>
                <path d={SETTINGS_ICON_PATH} fill="currentColor" />
              </svg>
              Manage
            </button>
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex border-b border-border gap-6">
          {TABS.map(tab => {
            const count = filterTickets(queueTickets, tab, '').length;
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={[
                  'flex items-center gap-1.5 pb-2.5 text-sm cursor-pointer border-0 bg-transparent whitespace-nowrap',
                  'transition-colors duration-150',
                  isActive
                    ? 'text-text font-medium shadow-[inset_0_-2px_0_var(--icon)]'
                    : 'text-text-weak hover:text-text',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                ].join(' ')}
              >
                {tab}
                {version === 'vision' && (
                  <span className={[
                    'inline-flex items-center justify-center min-w-[18px] h-[18px] px-1',
                    'rounded text-[11px] font-medium leading-none',
                    isActive ? 'bg-background-strong text-text' : 'bg-background-medium text-text-disabled',
                  ].join(' ')}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search + filter row — flex-wrap so controls stack on narrow viewports */}
        <div className="flex flex-wrap items-center justify-between py-4 gap-3">
          <div className="relative w-96">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 pointer-events-none">
              <SearchInputIcon />
            </span>
            <input
              type="text"
              placeholder="Search by name or ticket ID…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full h-8 pl-9 pr-3 text-sm border border-border rounded-md
                         bg-background-weak text-text placeholder:text-text-disabled
                         focus:outline-none focus:border-icon
                         transition-colors duration-150"
            />
          </div>

          <div className="flex items-center gap-1">
            <FilterPanel
              fields={TICKET_FIELDS}
              quickFilters={TICKET_QUICK_FILTERS}
              filters={filters}
              onChange={setFilters}
            />
            <button type="button"
              className="flex items-center gap-1.5 px-3 h-8 text-sm text-text-weak
                         border-0 bg-transparent rounded-md cursor-pointer
                         hover:bg-background-medium hover:text-text transition-colors">
              <SortIcon /> Sort
            </button>
            <button type="button" aria-label="More options"
              className="w-8 h-8 flex items-center justify-center text-text-weak
                         border-0 bg-transparent rounded-md cursor-pointer
                         hover:bg-background-medium hover:text-text transition-colors">
              <MoreIcon />
            </button>
          </div>
        </div>

      </div>

      {/* ── Table — fills remaining height, rows scroll inside ───────────── */}
      {/*
          Single overflow:auto container = the sticky context for both axes:
            • sticky top-0  on the header → sticks at the top of this div
            • sticky left-0 on frozen cols → sticks at the left of this div
          overscrollBehavior:'none' as inline style kills macOS rubber-band bounce
          (Tailwind class alone is unreliable in Safari; inline style is applied directly). */}
      <div className="flex-1 min-h-0 overflow-hidden px-6 pb-6">
        <div
          className="h-full overflow-auto"
          style={{ overscrollBehavior: 'none' }}
        >
          <div style={{ minWidth: '100%', width: 'max-content' }}>
            <TableHeader />
            {rows.length > 0
              ? rows.map((t, i) => (
                  <TableRow
                    key={t.id}
                    ticket={t}
                    onClick={() => { if (!hideDetail) navigate(`/tickets/${t.id}`); }}
                    onMoreAction={handleMoreAction}
                  />
                ))
              : (
                <div
                  className="flex items-center justify-center py-16 w-full text-sm text-text-disabled"
                  style={{ borderBottom: '1px solid var(--border)', borderRight: '1px solid var(--border)', borderLeft: '1px solid var(--border)' }}
                >
                  No tickets match your search.
                </div>
              )
            }
          </div>
        </div>
      </div>

    </div>
  );
}
