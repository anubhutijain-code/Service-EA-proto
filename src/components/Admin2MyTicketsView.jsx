import { useState } from 'react';
import { TICKETS, CURRENT_USER } from '../data/tickets';
import FilterPanel, { applyFilters } from './ui/FilterPanel';
import { StatusCell, SlaCell, PriorityPill, PersonCell, typoTicketNo, typoName, typoPriority, typoStatus, typoUpdated } from './ui/TicketCells';
import TicketMoreMenu from './ui/TicketMoreMenu';
import { TabState } from 'asana/web/ui/tabs/state/tab_state';
import { TabList } from 'asana/web/ui/tabs/tab_list';
import { Tab } from 'asana/web/ui/tabs/tab';
import { useServices } from '../contexts/ServicesContext';

const QUEUE_ICON_COLOR = {
  'IT Ops - T1': 'var(--customization-blue-light)',
  'HR Payroll':  'var(--customization-green-light)',
};

const TICKET_ACCESSORS = {
  status:   t => t.status,
  priority: t => t.priority,
  category: t => t.category,
  assignee: t => t.assignee?.name ?? '',
};

const MY_TICKETS_TABS = ['Tickets assigned to me', 'Collaborating'];

const TICKET_FIELDS = [
  { id: 'status',   label: 'Status',   type: 'select', options: ['Not started', 'In Progress', 'On hold', 'Resolved', 'Closed'] },
  { id: 'priority', label: 'Priority', type: 'select', options: ['Critical', 'High', 'Medium', 'Low'] },
  { id: 'category', label: 'Category', type: 'select', options: ['Access Management', 'Hardware', 'Software', 'Network', 'Other'] },
];

const TICKET_QUICK_FILTERS = [
  { id: 'open',     label: 'Open tickets', rules: [{ field: 'status', op: 'is not', value: 'Resolved' }] },
  { id: 'critical', label: 'Critical',     rules: [{ field: 'priority', op: 'is', value: 'Critical' }] },
];

const COL  = 'text-xs font-medium text-text-weak px-2 py-2 text-left whitespace-nowrap flex items-center';
const CELL = 'px-2 flex items-center';
const NAME_SHADOW = { boxShadow: '4px 0 6px -2px rgba(0,0,0,0.07)' };

function TableHeader({ isScrolled }) {
  return (
    <div
      className="flex items-stretch w-full bg-[var(--surface)] sticky top-0 z-[2]"
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      {/* Activity dot column — no label */}
      <div className="sticky left-0 bg-[var(--surface)] z-[3] w-[20px] shrink-0" />
      <div className={`${COL} sticky left-[20px]  bg-[var(--surface)] z-[3] w-[100px] shrink-0`}>#number</div>
      <div className={`${COL} sticky left-[120px] bg-[var(--surface)] z-[3] w-[300px] shrink-0`} style={isScrolled ? NAME_SHADOW : {}}>Name</div>
      <div className={`${COL} w-[130px] shrink-0`}>Priority</div>
      <div className={`${COL} w-[175px] shrink-0`}>Status</div>
      <div className={`${COL} w-[155px] shrink-0`}>Queue</div>
      <div className={`${COL} w-[101px] shrink-0`}>SLA</div>
      <div className={`${COL} w-[155px] shrink-0`}>Created on</div>
      <div className={`${COL} w-[155px] shrink-0`}>Last updated</div>
      <div className={`${COL} flex-1 min-w-[165px]`}>Requested by</div>
    </div>
  );
}

function TableRow({ ticket, isScrolled }) {
  const services = useServices();
  return (
    <div
      className="group relative flex items-stretch w-full h-[64px] bg-background-weak hover:bg-background-medium transition-colors"
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      {/* Activity dot */}
      <div className="sticky left-0 z-[1] bg-background-weak group-hover:bg-background-medium w-[20px] shrink-0 flex items-center justify-center">
        {ticket.hasActivity && (
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4573D2', flexShrink: 0, display: 'block' }} />
        )}
      </div>
      <div className={`${CELL} sticky left-[20px]  z-[1] bg-background-weak group-hover:bg-background-medium w-[100px] shrink-0`} style={typoTicketNo}>
        {ticket.id}
      </div>
      <div className={`${CELL} sticky left-[120px] z-[1] bg-background-weak group-hover:bg-background-medium w-[300px] shrink-0`} style={isScrolled ? NAME_SHADOW : undefined}>
        <span className="truncate" style={{ ...typoName, fontWeight: ticket.hasActivity ? 600 : 400 }}>{ticket.name}</span>
      </div>
      <div className={`${CELL} w-[130px] shrink-0`} style={typoPriority}>
        <PriorityPill priority={ticket.priority} />
      </div>
      <div className={`${CELL} w-[175px] shrink-0`} style={typoStatus}>
        <StatusCell status={ticket.status} />
      </div>
      <div className={`${CELL} w-[155px] shrink-0`}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 6px', borderRadius: 4, background: 'var(--background-medium)', color: 'var(--text)', fontSize: 12, fontWeight: 400, lineHeight: '16px', whiteSpace: 'nowrap' }}>
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" style={{ flexShrink: 0, color: QUEUE_ICON_COLOR[ticket.queue] ?? 'var(--icon)' }} aria-hidden="true">
            <path d="M3.18012 0H4.77019C5.86335 0 6.26087 0.0987653 6.70807 0.345679C7.10559 0.54321 7.45342 0.888889 7.65217 1.28395C7.85093 1.67901 8 2.07407 8 3.20988V4.79012C8 5.87654 7.90062 6.2716 7.65217 6.71605C7.45342 7.11111 7.10559 7.45679 6.70807 7.65432C6.31056 7.85185 5.91304 8 4.77019 8H3.18012C2.08696 8 1.68944 7.90123 1.24224 7.65432C0.84472 7.45679 0.496894 7.11111 0.298137 6.71605C0.0993788 6.22222 0 5.82716 0 4.74074V3.16049C0 2.07407 0.0993788 1.67901 0.347826 1.23457C0.546584 0.839506 0.89441 0.493827 1.29193 0.296296C1.68944 0.0987654 2.08696 0 3.18012 0Z" fill="currentColor"/>
          </svg>
          {ticket.queue ?? 'IT Ops - T1'}
        </span>
      </div>
      <div className={`${CELL} w-[101px] shrink-0`}>
        <SlaCell sla={ticket.sla} slaType={ticket.slaType} />
      </div>
      <div className={`${CELL} w-[155px] shrink-0`} style={typoUpdated}>
        {ticket.date}
      </div>
      <div className={`${CELL} w-[155px] shrink-0`} style={typoUpdated}>
        {ticket.updated}
      </div>
      <div className={`${CELL} flex-1 min-w-[165px] overflow-hidden`}>
        <PersonCell person={ticket.requester} nameOnly />
      </div>
      <div
        className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-[2]"
        onClick={e => e.stopPropagation()}
      >
        <TicketMoreMenu ticketId={ticket.id} onAction={() => {}} />
      </div>
    </div>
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

function MoreIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-4 h-4 fill-current" aria-hidden="true">
      <path d="M16,13c1.7,0,3,1.3,3,3s-1.3,3-3,3s-3-1.3-3-3S14.3,13,16,13z
               M3,13c1.7,0,3,1.3,3,3s-1.3,3-3,3s-3-1.3-3-3S1.3,13,3,13z
               M29,13c1.7,0,3,1.3,3,3s-1.3,3-3,3s-3-1.3-3-3S27.3,13,29,13z" />
    </svg>
  );
}

export default function Admin2MyTicketsView() {
  const services = useServices();
  const [activeTab, setActiveTab] = useState(MY_TICKETS_TABS[0]);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState([]);
  const [isScrolled, setIsScrolled] = useState(false);

  const baseTickets = activeTab === 'Tickets assigned to me'
    ? TICKETS.filter(t => t.assignee === CURRENT_USER)
    : TICKETS.filter(t =>
        t.assignee !== CURRENT_USER &&
        Array.isArray(t.collaborators) &&
        t.collaborators.includes(CURRENT_USER)
      );

  const searchFiltered = search.trim()
    ? baseTickets.filter(t =>
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.id.toLowerCase().includes(search.toLowerCase())
      )
    : baseTickets;

  const rows = applyFilters(searchFiltered, filters, TICKET_ACCESSORS);

  return (
    <div className="flex flex-col h-full overflow-hidden bg-background-weak">

      {/* Header + tabs + search — always visible */}
      <div className="shrink-0 px-6 pt-5">

        <h2 style={{ fontFamily: '"SF Pro Display"', fontSize: 20, fontWeight: 500, lineHeight: '28px', letterSpacing: '0.38px', color: 'var(--text)', margin: '0 0 10px' }}>
          My tickets
        </h2>

        <TabState services={services} selectedId={activeTab}>
          {state => (
            <TabList state={state} aria-label="My tickets tabs">
              {MY_TICKETS_TABS.map(tab => (
                <Tab
                  key={tab}
                  state={state}
                  id={tab}
                  label={tab}
                  onClick={() => setActiveTab(tab)}
                />
              ))}
            </TabList>
          )}
        </TabState>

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

      {/* Table — fills remaining height */}
      <div className="flex-1 min-h-0 overflow-hidden px-6 pb-6">
        <div
          className="h-full overflow-auto"
          style={{ overscrollBehavior: 'none' }}
          onScroll={e => setIsScrolled(e.currentTarget.scrollLeft > 0)}
        >
          <div style={{ minWidth: '100%', width: 'max-content' }}>
            <TableHeader isScrolled={isScrolled} />
            {rows.length > 0
              ? rows.map(t => (
                  <TableRow key={t.id} ticket={t} isScrolled={isScrolled} />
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
