import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVersion } from '../contexts/VersionContext';
import Pill from './Pill';
import StatCard from './StatCard';
import { HR_STATS, HR_TABS, HR_TICKETS, filterHRTickets } from '../data/tickets';
import TicketDetailView from './TicketDetailView';
import FilterPanel, { applyFilters } from './ui/FilterPanel';
import { SFT, SFM, LIGA } from '../constants/typography';
import { StatusIcon, SlaIcon, SlaCell, PriorityPill, PersonCell, typoTicketNo, typoName, typoPriority, typoStatus, typoUpdated } from './ui/TicketCells';
import TicketMoreMenu from './ui/TicketMoreMenu';

// ─── Icon paths ───────────────────────────────────────────────────────────────
const TICKET_ICON_PATH = "M10.6211 2C11.1883 2.0001 11.714 2.29344 12.0059 2.77246L14.7695 7.30859C14.9201 7.5558 15 7.83967 15 8.12793V12.0762C14.9998 12.9546 14.2767 13.6669 13.3848 13.667H2.61523C1.72329 13.6669 1.00023 12.9546 1 12.0762V8.12793C1 7.83967 1.07992 7.5558 1.23047 7.30859L3.99414 2.77246C4.28604 2.29344 4.81166 2.0001 5.37891 2H10.6211ZM2.07715 12.0762C2.07738 12.3688 2.31806 12.6064 2.61523 12.6064H13.3848C13.6819 12.6064 13.9226 12.3688 13.9229 12.0762V8.89355H11.8955C11.6917 8.89366 11.5052 9.00795 11.4141 9.1875L10.9326 10.1357C10.659 10.6747 10.0991 11.0156 9.4873 11.0156H6.51074C5.89909 11.0155 5.34 10.6745 5.06641 10.1357L4.58496 9.1875C4.49374 9.00787 4.30647 8.89355 4.10254 8.89355H2.07715V12.0762ZM5.37891 3.06055C5.19 3.06065 5.01527 3.1589 4.91797 3.31836L2.16602 7.83301H4.10254C4.71438 7.83301 5.27421 8.17395 5.54785 8.71289L6.0293 9.66113C6.12045 9.84063 6.30698 9.95394 6.51074 9.9541H9.4873C9.69124 9.9541 9.87753 9.84076 9.96875 9.66113L10.4512 8.71289C10.7248 8.17403 11.2838 7.83311 11.8955 7.83301H13.834L11.082 3.31836C10.9847 3.1589 10.81 3.06065 10.6211 3.06055H5.37891Z";
const SETTINGS_ICON_PATH = "M10.4995 8H4.94701C4.8314 7.43595 4.52482 6.92903 4.07897 6.5647C3.63313 6.20037 3.07528 6.00093 2.49951 6C1.12101 6 -0.000488281 7.1215 -0.000488281 8.5C-0.000488281 9.8785 1.12101 11 2.49951 11C3.07528 10.9991 3.63313 10.7996 4.07897 10.4353C4.52482 10.071 4.8314 9.56405 4.94701 9H10.4995C10.6321 9 10.7593 8.94732 10.8531 8.85355C10.9468 8.75979 10.9995 8.63261 10.9995 8.5C10.9995 8.36739 10.9468 8.24021 10.8531 8.14645C10.7593 8.05268 10.6321 8 10.4995 8ZM2.49951 10C1.67251 10 0.999512 9.327 0.999512 8.5C0.999512 7.673 1.67251 7 2.49951 7C3.32651 7 3.99951 7.673 3.99951 8.5C3.99951 9.327 3.32651 10 2.49951 10ZM9.49951 1C8.92374 1.00093 8.3659 1.20037 7.92005 1.5647C7.4742 1.92903 7.16763 2.43595 7.05201 3H1.49951C1.3669 3 1.23973 3.05268 1.14596 3.14645C1.05219 3.24021 0.999512 3.36739 0.999512 3.5C0.999512 3.63261 1.05219 3.75979 1.14596 3.85355C1.23973 3.94732 1.3669 4 1.49951 4H7.05201C7.16763 4.56405 7.4742 5.07097 7.92005 5.4353C8.3659 5.79963 8.92374 5.99907 9.49951 6C10.878 6 11.9995 4.8785 11.9995 3.5C11.9995 2.1215 10.878 1 9.49951 1ZM9.49951 5C8.67251 5 7.99951 4.327 7.99951 3.5C7.99951 2.673 8.67251 2 9.49951 2C10.3265 2 10.9995 2.673 10.9995 3.5C10.9995 4.327 10.3265 5 9.49951 5Z";
const HR_FACEPILE = [{ i: 'SK', bg: '#B57BFF' }, { i: 'TM', bg: '#FFB347' }, { i: 'LR', bg: '#6FC991' }];

// ─── Filter config ────────────────────────────────────────────────────────────
const HR_FILTER_FIELDS = [
  { id: 'status',    label: 'Status',    type: 'select', options: ['Not started', 'In Progress', 'On hold', 'Investigating', 'Resolved'] },
  { id: 'priority',  label: 'Priority',  type: 'select', options: ['Critical', 'High', 'Medium', 'Low'] },
  { id: 'issueType', label: 'Issue type', type: 'select', options: ['Leave', 'Payroll', 'Benefits', 'Onboarding', 'Performance', 'Other'] },
  { id: 'assignee',  label: 'Assignee',  type: 'text' },
];

const HR_QUICK_FILTERS = [
  { id: 'open',     label: 'Open cases', rules: [{ field: 'status', op: 'is not', value: 'Resolved' }] },
  { id: 'critical', label: 'Critical',   rules: [{ field: 'priority', op: 'is', value: 'Critical' }] },
  { id: 'overdue',  label: 'Overdue',    rules: [{ field: 'status', op: 'is', value: 'On hold' }] },
];

const HR_ACCESSORS = {
  status:    t => t.status,
  priority:  t => t.priority,
  issueType: t => t.issueType,
  assignee:  t => t.assignee?.name ?? '',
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

// ─── Issue type pill ──────────────────────────────────────────────────────────

const ISSUE_TYPE_COLORS = {
  Leave:       { bg: '#EDE9FE', color: '#5B21B6' },
  Payroll:     { bg: '#FEF3C7', color: '#92400E' },
  Benefits:    { bg: '#DCFCE7', color: '#166534' },
  Onboarding:  { bg: '#DBEAFE', color: '#1D4ED8' },
  Performance: { bg: '#FEE2E2', color: '#991B1B' },
  Policy:      { bg: 'var(--priority-low-bg)', color: 'var(--priority-low-text)' },
  Offboarding: { bg: '#FFF7ED', color: '#9A3412' },
};

function IssueTypePill({ type }) {
  const { bg, color } = ISSUE_TYPE_COLORS[type] ?? { bg: 'var(--priority-low-bg)', color: 'var(--priority-low-text)' };
  return <Pill bg={bg} color={color} label={type} />;
}

// ─── Status cell ──────────────────────────────────────────────────────────────

function StatusCell({ status }) {
  return <Pill icon={<StatusIcon status={status} />} label={status} />;
}

// ─── Table ────────────────────────────────────────────────────────────────────
// Columns: Ticket # (120) · Name (280) · Issue Type (150) · Status (175) ·
//          Last Updated (155) · Priority (130) · Employee (165) · Assigned to (flex)

const COL  = 'text-xs font-medium text-text-weak px-2 py-2 text-left whitespace-nowrap flex items-center';
const CELL = 'px-2 flex items-center';
const divStyle = { borderRight: '1px solid var(--border)' };

function TableHeader() {
  return (
    <div
      className="flex items-stretch w-full bg-[var(--surface)] sticky top-0 z-[2]"
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      <div className={`${COL} sticky left-0       bg-[var(--surface)] z-[3] w-[120px] shrink-0`} style={divStyle}>Case number</div>
      <div className={`${COL} sticky left-[120px] bg-[var(--surface)] z-[3] w-[280px] shrink-0`} style={divStyle}>Name</div>
      <div className={`${COL} w-[150px] shrink-0`} style={divStyle}>Issue type</div>
      <div className={`${COL} w-[175px] shrink-0`} style={divStyle}>Status</div>
      <div className={`${COL} w-[155px] shrink-0`} style={divStyle}>Last updated</div>
      <div className={`${COL} w-[101px] shrink-0`} style={divStyle}>SLA</div>
      <div className={`${COL} w-[130px] shrink-0`} style={divStyle}>Priority</div>
      <div className={`${COL} w-[165px] shrink-0`} style={divStyle}>Employee</div>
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
      <div className={`${CELL} sticky left-[120px] z-[1] bg-background-weak group-hover:bg-background-medium w-[280px] shrink-0 flex flex-col justify-center`}
           style={divStyle}>
        <div className="flex flex-col gap-0.5 w-full min-w-0" style={typoName}>
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="truncate">{ticket.name}</span>
          </div>
          <span className="flex items-center gap-1" style={{ fontSize: 12, color: 'var(--text-disabled)' }}>
            <CalendarIcon />
            {ticket.date}
          </span>
        </div>
      </div>
      <div className={`${CELL} w-[150px] shrink-0 flex items-center`} style={divStyle}>
        <IssueTypePill type={ticket.issueType} />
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
      <div className={`${CELL} w-[130px] shrink-0 flex items-center`} style={{ ...divStyle, ...typoPriority }}>
        <PriorityPill priority={ticket.priority} />
      </div>
      <div className={`${CELL} w-[165px] shrink-0 overflow-hidden flex items-center`} style={divStyle}>
        <PersonCell person={ticket.employee} />
      </div>
      <div className={`${CELL} w-[165px] shrink-0 overflow-hidden flex items-center`} style={divStyle}>
        <PersonCell person={ticket.assignee} />
      </div>
      <div className={`${CELL} flex-1 min-w-[165px] overflow-hidden`}>
        <PersonCell person={ticket.requester ?? ticket.employee} />
      </div>
      <div
        className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-[2]"
        onClick={e => e.stopPropagation()}
      >
        <TicketMoreMenu ticketId={ticket.id} onAction={onMoreAction} />
      </div>
    </div>
  );
}

// ─── HRTicketsDashboard ───────────────────────────────────────────────────────

export default function HRTicketsDashboard({ extraTickets = [], onHRCaseStatusChange, onGoToLinkedITTicket, deepLinkTicketId, onDeepLinkHandled, onURLBack = null, initialTab = 'All Cases' }) {
  const navigate = useNavigate();
  const { version } = useVersion();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [hrStatusOverrides, setHrStatusOverrides] = useState({});

  function handleMoreAction(actionId, ticketId) {
    if (actionId === 'mark_resolved') {
      setHrStatusOverrides(p => ({ ...p, [ticketId]: 'Resolved' }));
    } else if (actionId === 'close_and_move') {
      setHrStatusOverrides(p => ({ ...p, [ticketId]: 'Closed' }));
      navigate('/projects/it-escalations');
    }
  }

  const allTickets = [...extraTickets, ...HR_TICKETS].map(t =>
    hrStatusOverrides[t.id] ? { ...t, status: hrStatusOverrides[t.id] } : t
  );

  useEffect(() => {
    if (!deepLinkTicketId) return;
    if (!hideDetail) {
      const found = allTickets.find(t => t.id === deepLinkTicketId);
      if (found) setSelectedTicket(found);
    }
    onDeepLinkHandled?.();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deepLinkTicketId]);
  const rows = applyFilters(filterHRTickets(allTickets, activeTab, search), filters, HR_ACCESSORS);

  function handleHRStatusChange(newStatus) {
    if (!selectedTicket) return;
    setSelectedTicket(prev => ({ ...prev, status: newStatus }));
    setHrStatusOverrides(prev => ({ ...prev, [selectedTicket.id]: newStatus }));
    const itTicketId = selectedTicket.linkedFromId ?? null;
    onHRCaseStatusChange?.(selectedTicket.id, itTicketId, newStatus);
  }

  const hideDetail = version === 'ea' || version === 'ga';

  if (selectedTicket && !hideDetail) {
    return (
      <TicketDetailView
        ticket={selectedTicket}
        onBack={() => { setSelectedTicket(null); onURLBack?.(); }}
        onHRStatusChange={handleHRStatusChange}
        onGoToLinkedITTicket={onGoToLinkedITTicket}
      />
    );
  }

  return (
    <div className="flex flex-col h-full overflow-hidden bg-background-weak">

      {/* ── Queue header + tabs + search ── */}
      <div className="shrink-0 px-6 pt-5">

        {/* Object header: title row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, border: '1px solid var(--customization-green-border-prototype)', background: 'var(--customization-green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ color: 'var(--customization-green-medium)' }}>
                <path d={TICKET_ICON_PATH} fill="currentColor" />
              </svg>
            </div>
            <h2 style={{ fontFamily: '"SF Pro Display"', fontSize: 20, fontWeight: 500, lineHeight: '28px', letterSpacing: '0.38px', color: 'var(--text)', margin: 0 }}>HR Payroll</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {HR_FACEPILE.map((a, idx) => (
                <div key={idx} style={{ width: 24, height: 24, borderRadius: '50%', background: a.bg, border: '1.5px solid var(--background-weak)', marginLeft: idx === 0 ? 0 : -6, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 3 - idx }}>
                  <span style={{ fontSize: 9, fontWeight: 600, color: 'white', lineHeight: 1 }}>{a.i}</span>
                </div>
              ))}
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--background-medium)', border: '1.5px solid var(--background-weak)', marginLeft: -6, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 0 }}>
                <span style={{ fontSize: 9, fontWeight: 600, color: 'var(--text-weak)', lineHeight: 1 }}>+3</span>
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
          {HR_TABS.map(tab => {
            const count = filterHRTickets(allTickets, tab, '').length;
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

        {/* Search + filter row */}
        <div className="flex flex-wrap items-center justify-between py-4 gap-3">
          <div className="relative w-96">
            <span className="absolute top-1/2 left-3 -translate-y-1/2 pointer-events-none">
              <SearchInputIcon />
            </span>
            <input
              type="text"
              placeholder="Search by name or case ID…"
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
              fields={HR_FILTER_FIELDS}
              quickFilters={HR_QUICK_FILTERS}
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

      {/* ── Table ── */}
      <div className="flex-1 min-h-0 overflow-hidden px-6 pb-6">
        <div
          className="h-full overflow-auto"
          style={{ overscrollBehavior: 'none' }}
        >
          <div style={{ minWidth: '100%', width: 'max-content' }}>
            <TableHeader />
            {rows.length > 0
              ? rows.map(t => <TableRow key={t.id} ticket={t} onClick={() => { if (!hideDetail) navigate(`/hr-tickets/${t.id}`); }} onMoreAction={handleMoreAction} />)
              : (
                <div
                  className="flex items-center justify-center py-16 w-full text-sm text-text-disabled"
                  style={{ borderBottom: '1px solid var(--border)', borderRight: '1px solid var(--border)', borderLeft: '1px solid var(--border)' }}
                >
                  No cases match your search.
                </div>
              )
            }
          </div>
        </div>
      </div>

    </div>
  );
}
