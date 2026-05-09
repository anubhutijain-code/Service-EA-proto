// ─── Dashboard data ────────────────────────────────────────────────────────────

export const BUSINESS_IMPACT = {
  effortByDept: [
    { name: 'Engineering',     pct: 30 },
    { name: 'Product',         pct: 24 },
    { name: 'Marketing',       pct: 18 },
    { name: 'Sales',           pct: 15 },
    { name: 'HR / People Ops', pct: 13 },
  ],
  deptGoals: [
    { dept: 'Engineering',     effort: '30%', goal: 'Improve infrastructure scalability & reliability',        initiatives: 'Cloud modernization; CI/CD automation; developer self-service portal', outcomes: '40% faster build times; 99.9% uptime'             },
    { dept: 'Product',         effort: '24%', goal: 'Accelerate release velocity & improve feature quality',   initiatives: 'Workflow orchestration; release health dashboard',                  outcomes: '18% faster delivery; 30% fewer rollbacks'         },
    { dept: 'Marketing',       effort: '18%', goal: 'Automate campaigns & improve lead conversion insights',   initiatives: 'CRM + marketing automation; analytics pipelines',                  outcomes: '12% higher campaign throughput; 9% better lead quality' },
    { dept: 'Sales',           effort: '15%', goal: 'Increase pipeline visibility & streamline quoting',       initiatives: 'Salesforce sync reliability; deal desk automation',                 outcomes: '15% faster deal cycles; 10 hrs saved per rep/month' },
    { dept: 'HR / People Ops', effort: '13%', goal: 'Simplify onboarding & improve employee experience',       initiatives: 'Automated provisioning; AI helpdesk for HR requests',               outcomes: '620 hrs saved/quarter; +8 pt employee CSAT'       },
  ],
  strategicThemes: [
    { pct: '54%', name: 'Velocity & Delivery',          depts: 'Engineering + Product',  desc: 'Faster release cycles; improved reliability'         },
    { pct: '33%', name: 'Growth Enablement',            depts: 'Marketing + Sales',      desc: 'Higher campaign throughput; faster deal cycles'      },
    { pct: '13%', name: 'Employee Experience & Trust',  depts: 'HR + Security',          desc: 'Hours saved; higher satisfaction scores'             },
  ],
  predictiveTrends: [
    { week: 'Week 1', actual: 92,   predicted: 95  },
    { week: 'Week 2', actual: 88,   predicted: 100 },
    { week: 'Week 3', actual: null, predicted: 105 },
    { week: 'Week 4', actual: null, predicted: 112 },
  ],
  topTeams: [
    { name: 'Platform Engineering', hrs: 120 },
    { name: 'Customer Success',     hrs: 95  },
    { name: 'Product Development',  hrs: 87  },
    { name: 'Marketing Ops',        hrs: 68  },
    { name: 'Sales Engineering',    hrs: 52  },
  ],
  slaCompliance: 94,
  projectSuccessRate: 91,
};

export const TICKET_RESOLUTION_BY_TYPE = [
  {
    type: 'Access Management Inefficiency',
    insight: '4 departments consistently report access management delays since 6 weeks',
    total: 124,
    aiSelf:     { count: 12, pct: 10 },
    aiAssisted: { count: 89, pct: 72 },
    humanOnly:  { count: 23, pct: 19 },
    avgTime: '22.5 hrs', avgTimePct: 90,
    highlight: true, action: 'Create Project',
  },
  {
    type: 'Password Reset – Self-Service Portal',
    total: 87,
    aiSelf:     { count: 64, pct: 74 },
    aiAssisted: { count: 18, pct: 21 },
    humanOnly:  { count: 5,  pct: 6  },
    avgTime: '3 min', avgTimePct: 12,
  },
  {
    type: 'Software Install – Standard Desktop Applications',
    total: 56,
    aiSelf:     { count: 8,  pct: 14 },
    aiAssisted: { count: 32, pct: 57 },
    humanOnly:  { count: 16, pct: 29 },
    avgTime: '4.5 hrs', avgTimePct: 45,
  },
  {
    type: 'Hardware Issue – Laptop/Desktop Troubleshooting',
    total: 43,
    aiSelf:     { count: 2,  pct: 5  },
    aiAssisted: { count: 15, pct: 35 },
    humanOnly:  { count: 26, pct: 60 },
    avgTime: '6.8 hrs', avgTimePct: 68,
  },
  {
    type: 'Network Connectivity – VPN & WiFi Issues',
    total: 68,
    aiSelf:     { count: 28, pct: 41 },
    aiAssisted: { count: 31, pct: 46 },
    humanOnly:  { count: 9,  pct: 13 },
    avgTime: '1.2 hrs', avgTimePct: 24,
  },
  {
    type: 'Application Error – CRM & Business Tools',
    total: 92,
    aiSelf:     { count: 18, pct: 20 },
    aiAssisted: { count: 54, pct: 59 },
    humanOnly:  { count: 20, pct: 22 },
    avgTime: '3.4 hrs', avgTimePct: 34,
  },
];

export const KB_PERFORMANCE = {
  deflectionRate: 68,
  articlesPublished: 142,
  searchHitRate: 81,
  topArticles: [
    { title: 'Reset Your Password',          views: 1240, deflections: 892, pct: 72, rating: 4.8, trend: 'up',     optimization: 'Add a video walkthrough — high traffic article with room to improve deflection' },
    { title: 'VPN Setup & Troubleshooting',  views: 876,  deflections: 654, pct: 75, rating: 4.5, trend: 'up',     optimization: 'Update screenshots for latest VPN client — reported as outdated in 12 tickets' },
    { title: 'Request Software Access',      views: 732,  deflections: 521, pct: 71, rating: 4.3, trend: 'stable', optimization: 'Add approval timeline section — repeat follow-up tickets suggest missing context' },
    { title: 'Salesforce Login Issues',      views: 618,  deflections: 298, pct: 48, rating: 3.9, trend: 'down',   optimization: 'Low deflect rate — add SSO troubleshooting steps and MFA reset instructions' },
    { title: 'New Employee Onboarding Guide',views: 542,  deflections: 421, pct: 78, rating: 4.6, trend: 'up',     optimization: 'Consider splitting into role-specific guides to improve search relevance' },
  ],
  searchGaps: [
    { query: 'outlook calendar sync',    count: 47 },
    { query: 'printer setup mac',        count: 38 },
    { query: '2fa authenticator lost',   count: 31 },
  ],
};

export const QUEUE_OPTIONS = [
  { id: 'all', label: 'All Queues' },
  { id: 'it',  label: 'IT Tickets' },
  { id: 'hr',  label: 'HR Tickets' },
];

// 8-week date labels (working days, Jan 13 – Mar 7)
const WDAYS = [
  'Jan 13','Jan 14','Jan 15','Jan 16','Jan 17',
  'Jan 20','Jan 21','Jan 22','Jan 23','Jan 24',
  'Jan 27','Jan 28','Jan 29','Jan 30','Jan 31',
  'Feb 3','Feb 4','Feb 5','Feb 6','Feb 7',
  'Feb 10','Feb 11','Feb 12','Feb 13','Feb 14',
  'Feb 17','Feb 18','Feb 19','Feb 20','Feb 21',
  'Feb 24','Feb 25','Feb 26','Feb 27','Feb 28',
  'Mar 3','Mar 4','Mar 5','Mar 6','Mar 7',
];

export const TEAM_DATA = {
  todayIndex: 32,  // index into WDAYS = Mar 5 (today)
  dates: WDAYS,
  summary: { totalOpen: 142, avgCsat: 4.2, slaBreaches: 7, resolvedThisWeek: 141 },
  agents: [
    {
      id: 'a1', name: 'Marcus Rivera', initials: 'MR', color: '#D43D5D',
      daily: [22,24,25,23,26, 28,30,28,26,24, 26,28,36,38,30, 26,28,26,28,30, 28,36,38,40,36, 28,26,24,28,30, 28,30,28,36,38, 36,30,28,26,24],
      csat: 3.9, avgResolution: '4.2 hrs', resolvedThisWeek: 22, slaHealth: 72,
    },
    {
      id: 'a2', name: 'Jamie Chen', initials: 'JC', color: '#4273D1',
      daily: [18,16,15,14,12, 14,15,13,14,13, 16,14,12,11,13, 12,14,13,12,11, 10,35,13,11,10, 12,13,14,13,12, 14,14,14,13,12, 11,12,13,14,14],
      csat: 4.8, avgResolution: '1.4 hrs', resolvedThisWeek: 31, slaHealth: 96,
    },
    {
      id: 'a3', name: 'Priya Nair', initials: 'PN', color: '#5DA182',
      daily: [20,21,22,20,22, 23,24,22,24,25, 24,26,25,26,27, 26,28,36,28,26, 27,29,28,29,29, 28,30,29,28,29, 29,36,28,29,29, 28,27,28,28,29],
      csat: 4.3, avgResolution: '2.8 hrs', resolvedThisWeek: 27, slaHealth: 84,
    },
    {
      id: 'a4', name: 'Devon Walsh', initials: 'DW', color: '#7C5EA8',
      daily: [0,0,0,0,0, 0,0,0,0,0, 2,3,4,5,5, 5,6,5,6,6, 6,7,6,7,7, 6,7,7,6,6, 6,6,6,6,6, 5,6,6,6,6],
      csat: 4.6, avgResolution: '1.1 hrs', resolvedThisWeek: 18, slaHealth: 100,
    },
    {
      id: 'a5', name: 'Sana Okafor', initials: 'SO', color: '#7C5EA8',
      daily: [18,19,20,19,21, 20,22,21,22,21, 22,23,22,23,22, 22,24,23,22,23, 22,36,22,23,22, 21,22,22,23,22, 22,22,22,22,22, 21,22,21,22,22],
      csat: 4.1, avgResolution: '3.1 hrs', resolvedThisWeek: 24, slaHealth: 91,
    },
    {
      id: 'a6', name: 'Tom Reyes', initials: 'TR', color: '#ECBD85',
      daily: [14,15,16,16,18, 18,20,21,22,22, 23,24,24,25,26, 26,27,28,28,29, 29,30,31,30,31, 31,36,32,30,28, 30,30,36,38,30, 28,36,30,28,26],
      csat: 3.7, avgResolution: '5.0 hrs', resolvedThisWeek: 19, slaHealth: 79,
    },
  ],
};

// Hex values of Asana design tokens (used in SVG fill attributes)
const BLUE   = '#4273D1'; // --selected-background-strong
const GREEN  = '#5DA182'; // --success-background-strong
const AMBER  = '#ECBD85'; // --warning-background-strong
const ROSE   = '#D43D5D'; // --danger-background-strong
const PURPLE = '#7C5EA8'; // no token — muted purple for secondary series

// ─── DASHBOARD_DATA — keyed by [queueId][timePeriod] ──────────────────────────
// timePeriod keys: 'This week' | 'This month' | 'Last 3 months'

export const DASHBOARD_DATA = {
  all: {
    'This week': {
      kpis: [
        { label: 'SLA Compliance',  value: '92%',    secondary: null,           secondaryLabel: null,         trend: '+1% vs last week',    trendGood: true,  description: 'Requests resolved within SLA deadline / total requests this period.', spark: [90,91,90,92,91,92,92] },
        { label: 'Total Requests',   value: '62',     secondary: '5 SLA breached', secondaryLabel: 'SLA breached', trend: '+4 vs last week',   trendGood: false, description: 'Total requests created vs. SLA breaches this period.', spark: [] },
        { label: 'AI resolution rate', value: '44%',    secondary: null,           secondaryLabel: null,         trend: '+3% vs last week',    trendGood: true,  description: 'Share of requests resolved by AI without agent involvement.', spark: [] },
        { label: 'MTTR',            value: '2.6 hrs',secondary: null,           secondaryLabel: null,         trend: '–0.2 hrs vs last week', trendGood: true,description: 'Mean time from request creation to resolution (all requests).', spark: [] },
        { label: 'MTTA',            value: '41 min', secondary: null,           secondaryLabel: null,         trend: '–3 min vs last week', trendGood: true,  description: 'Mean time to first agent response on escalated requests.', spark: [] },
      ],
      ticketsByCategory: [
        { name: 'Service Requests', value: 72,  color: BLUE  },
        { name: 'Incidents',        value: 36,  color: GREEN },
        { name: 'Changes',          value: 17,  color: AMBER },
      ],
      backlogTrend: [
        { month: 'Mon', count: 38, created: 12, resolved: 14 },
        { month: 'Tue', count: 36, created: 14, resolved: 15 },
        { month: 'Wed', count: 35, created: 11, resolved: 12 },
        { month: 'Thu', count: 33, created: 13, resolved: 14 },
        { month: 'Fri', count: 31, created: 9,  resolved: 10 },
      ],
      weeklyVolume: [
        { day: 'Mon', Deflected: 3,  Resolved: 8  },
        { day: 'Tue', Deflected: 5,  Resolved: 10 },
        { day: 'Wed', Deflected: 3,  Resolved: 9  },
        { day: 'Thu', Deflected: 5,  Resolved: 11 },
        { day: 'Fri', Deflected: 2,  Resolved: 7  },
      ],
      automationCoverage: { total: 105, aiResolved: 58, ruleBased: 47 },
    },
    'This month': {
      kpis: [
        { label: 'SLA Compliance',  value: '94%',    secondary: null,            secondaryLabel: null,         trend: '+3% vs last month',    trendGood: true,  description: 'Requests resolved within SLA deadline / total requests this period.', spark: [88,89,90,91,92,93,94] },
        { label: 'Total Requests',   value: '248',    secondary: '18 SLA breached', secondaryLabel: 'SLA breached', trend: '+12 vs last month', trendGood: false, description: 'Total requests created vs. SLA breaches this period.', spark: [] },
        { label: 'AI resolution rate', value: '46%',    secondary: null,            secondaryLabel: null,         trend: '+12% vs last month',   trendGood: true,  description: 'Share of requests resolved by AI without agent involvement.', spark: [] },
        { label: 'MTTR',            value: '2.4 hrs',secondary: null,            secondaryLabel: null,         trend: '–0.5 hrs vs last month', trendGood: true,description: 'Mean time from request creation to resolution (all requests).', spark: [] },
        { label: 'MTTA',            value: '38 min', secondary: null,            secondaryLabel: null,         trend: '–6 min vs last month', trendGood: true,  description: 'Mean time to first agent response on escalated requests.', spark: [] },
      ],
      ticketsByCategory: [
        { name: 'Service Requests', value: 289, color: BLUE  },
        { name: 'Incidents',        value: 145, color: GREEN },
        { name: 'Changes',          value: 67,  color: AMBER },
      ],
      backlogTrend: [
        { month: 'Jan', count: 160, created: 48, resolved: 56 },
        { month: 'Feb', count: 145, created: 44, resolved: 52 },
        { month: 'Mar', count: 130, created: 50, resolved: 57 },
        { month: 'Apr', count: 110, created: 42, resolved: 50 },
        { month: 'May', count: 95,  created: 46, resolved: 54 },
        { month: 'Jun', count: 80,  created: 38, resolved: 44 },
      ],
      weeklyVolume: [
        { day: 'Mon', Deflected: 14, Resolved: 32 },
        { day: 'Tue', Deflected: 18, Resolved: 42 },
        { day: 'Wed', Deflected: 12, Resolved: 38 },
        { day: 'Thu', Deflected: 20, Resolved: 44 },
        { day: 'Fri', Deflected: 10, Resolved: 28 },
      ],
      automationCoverage: { total: 420, aiResolved: 231, ruleBased: 189 },
    },
    'Last 3 months': {
      kpis: [
        { label: 'SLA Compliance',  value: '91%',    secondary: null,            secondaryLabel: null,          trend: '+5% vs last quarter',    trendGood: true,  description: 'Requests resolved within SLA deadline / total requests this period.', spark: [84,85,87,88,89,90,91] },
        { label: 'Total Requests',   value: '724',    secondary: '52 SLA breached', secondaryLabel: 'SLA breached', trend: '+38 vs last quarter', trendGood: false, description: 'Total requests created vs. SLA breaches this period.', spark: [] },
        { label: 'AI resolution rate', value: '46%',    secondary: null,            secondaryLabel: null,          trend: '+18% vs last quarter',   trendGood: true,  description: 'Share of requests resolved by AI without agent involvement.', spark: [] },
        { label: 'MTTR',            value: '2.4 hrs',secondary: null,            secondaryLabel: null,          trend: '–1.8 hrs vs last quarter', trendGood: true,description: 'Mean time from request creation to resolution (all requests).', spark: [] },
        { label: 'MTTA',            value: '38 min', secondary: null,            secondaryLabel: null,          trend: '–18 min vs last quarter', trendGood: true,  description: 'Mean time to first agent response on escalated requests.', spark: [] },
      ],
      ticketsByCategory: [
        { name: 'Service Requests', value: 812, color: BLUE  },
        { name: 'Incidents',        value: 418, color: GREEN },
        { name: 'Changes',          value: 194, color: AMBER },
      ],
      backlogTrend: [
        { month: 'Jan', count: 210, created: 62, resolved: 70 },
        { month: 'Feb', count: 195, created: 58, resolved: 65 },
        { month: 'Mar', count: 180, created: 65, resolved: 72 },
        { month: 'Apr', count: 162, created: 54, resolved: 62 },
        { month: 'May', count: 148, created: 60, resolved: 68 },
        { month: 'Jun', count: 135, created: 50, resolved: 58 },
        { month: 'Jul', count: 128, created: 55, resolved: 62 },
        { month: 'Aug', count: 118, created: 48, resolved: 55 },
        { month: 'Sep', count: 108, created: 52, resolved: 60 },
        { month: 'Oct', count: 98,  created: 45, resolved: 52 },
        { month: 'Nov', count: 90,  created: 50, resolved: 56 },
        { month: 'Dec', count: 80,  created: 42, resolved: 48 },
      ],
      weeklyVolume: [
        { day: 'Jan W3', Deflected: 52, Resolved: 128 },
        { day: 'Jan W4', Deflected: 58, Resolved: 142 },
        { day: 'Feb W1', Deflected: 44, Resolved: 118 },
        { day: 'Feb W2', Deflected: 62, Resolved: 148 },
        { day: 'Feb W3', Deflected: 56, Resolved: 132 },
        { day: 'Mar W1', Deflected: 48, Resolved: 124 },
        { day: 'Mar W2', Deflected: 54, Resolved: 136 },
        { day: 'Mar W3', Deflected: 60, Resolved: 144 },
        { day: 'Mar W4', Deflected: 50, Resolved: 128 },
        { day: 'Apr W1', Deflected: 46, Resolved: 118 },
        { day: 'Apr W2', Deflected: 52, Resolved: 130 },
        { day: 'Apr W3', Deflected: 48, Resolved: 122 },
      ],
      automationCoverage: { total: 1260, aiResolved: 693, ruleBased: 567 },
    },
  },

  it: {
    'This week': {
      kpis: [
        { label: 'SLA Compliance',  value: '89%',    secondary: null,            secondaryLabel: null,         trend: '+1% vs last week',    trendGood: true,  description: 'Requests resolved within SLA deadline / total requests this period.', spark: [88,88,89,88,89,89,89] },
        { label: 'Total Requests',   value: '36',     secondary: '3 SLA breached', secondaryLabel: 'SLA breached', trend: '+2 vs last week',  trendGood: false, description: 'Total requests created vs. SLA breaches this period.', spark: [] },
        { label: 'AI resolution rate', value: '50%',    secondary: null,            secondaryLabel: null,         trend: '+2% vs last week',    trendGood: true,  description: 'Share of requests resolved by AI without agent involvement.', spark: [] },
        { label: 'MTTR',            value: '2.0 hrs',secondary: null,            secondaryLabel: null,         trend: '–0.1 hrs vs last week', trendGood: true,description: 'Mean time from request creation to resolution (all requests).', spark: [] },
        { label: 'MTTA',            value: '30 min', secondary: null,            secondaryLabel: null,         trend: '–2 min vs last week', trendGood: true,  description: 'Mean time to first agent response on escalated requests.', spark: [] },
      ],
      ticketsByCategory: [
        { name: 'Access Mgmt', value: 31, color: BLUE  },
        { name: 'Hardware',    value: 22, color: GREEN },
        { name: 'Software',    value: 14, color: AMBER },
        { name: 'Network',     value: 17, color: ROSE  },
      ],
      backlogTrend: [
        { month: 'Mon', count: 22, created: 7, resolved: 8  },
        { month: 'Tue', count: 20, created: 8, resolved: 9  },
        { month: 'Wed', count: 19, created: 6, resolved: 7  },
        { month: 'Thu', count: 18, created: 8, resolved: 9  },
        { month: 'Fri', count: 16, created: 5, resolved: 6  },
      ],
      weeklyVolume: [
        { day: 'Mon', Deflected: 2, Resolved: 4  },
        { day: 'Tue', Deflected: 3, Resolved: 6  },
        { day: 'Wed', Deflected: 2, Resolved: 5  },
        { day: 'Thu', Deflected: 3, Resolved: 6  },
        { day: 'Fri', Deflected: 1, Resolved: 3  },
      ],
      automationCoverage: { total: 45, aiResolved: 23, ruleBased: 22 },
    },
    'This month': {
      kpis: [
        { label: 'SLA Compliance',  value: '91%',    secondary: null,            secondaryLabel: null,         trend: '+1% vs last month',    trendGood: true,  description: 'Requests resolved within SLA deadline / total requests this period.', spark: [86,87,88,88,89,90,91] },
        { label: 'Total Requests',   value: '142',    secondary: '23 SLA breached', secondaryLabel: 'SLA breached', trend: '+8 vs last month', trendGood: false, description: 'Total requests created vs. SLA breaches this period.', spark: [] },
        { label: 'AI resolution rate', value: '52%',    secondary: null,            secondaryLabel: null,         trend: '+8% vs last month',    trendGood: true,  description: 'Share of requests resolved by AI without agent involvement.', spark: [] },
        { label: 'MTTR',            value: '1.8 hrs',secondary: null,            secondaryLabel: null,         trend: '–0.4 hrs vs last month', trendGood: true,description: 'Mean time from request creation to resolution (all requests).', spark: [] },
        { label: 'MTTA',            value: '31 min', secondary: null,            secondaryLabel: null,         trend: '–5 min vs last month', trendGood: true,  description: 'Mean time to first agent response on escalated requests.', spark: [] },
      ],
      ticketsByCategory: [
        { name: 'Access Mgmt', value: 124, color: BLUE  },
        { name: 'Hardware',    value: 87,  color: GREEN },
        { name: 'Software',    value: 56,  color: AMBER },
        { name: 'Network',     value: 68,  color: ROSE  },
      ],
      backlogTrend: [
        { month: 'Jan', count: 80, created: 26, resolved: 30 },
        { month: 'Feb', count: 72, created: 24, resolved: 28 },
        { month: 'Mar', count: 65, created: 28, resolved: 32 },
        { month: 'Apr', count: 55, created: 22, resolved: 26 },
        { month: 'May', count: 48, created: 26, resolved: 30 },
        { month: 'Jun', count: 42, created: 20, resolved: 24 },
      ],
      weeklyVolume: [
        { day: 'Mon', Deflected: 8,  Resolved: 18 },
        { day: 'Tue', Deflected: 10, Resolved: 22 },
        { day: 'Wed', Deflected: 7,  Resolved: 20 },
        { day: 'Thu', Deflected: 12, Resolved: 24 },
        { day: 'Fri', Deflected: 5,  Resolved: 14 },
      ],
      automationCoverage: { total: 180, aiResolved: 94, ruleBased: 86 },
    },
    'Last 3 months': {
      kpis: [
        { label: 'SLA Compliance',  value: '89%',    secondary: null,            secondaryLabel: null,          trend: '+4% vs last quarter',    trendGood: true,  description: 'Requests resolved within SLA deadline / total requests this period.', spark: [83,84,86,87,88,89,89] },
        { label: 'Total Requests',   value: '414',    secondary: '38 SLA breached', secondaryLabel: 'SLA breached', trend: '+22 vs last quarter', trendGood: false, description: 'Total requests created vs. SLA breaches this period.', spark: [] },
        { label: 'AI resolution rate', value: '52%',    secondary: null,            secondaryLabel: null,          trend: '+14% vs last quarter',   trendGood: true,  description: 'Share of requests resolved by AI without agent involvement.', spark: [] },
        { label: 'MTTR',            value: '1.8 hrs',secondary: null,            secondaryLabel: null,          trend: '–1.3 hrs vs last quarter', trendGood: true,description: 'Mean time from request creation to resolution (all requests).', spark: [] },
        { label: 'MTTA',            value: '28 min', secondary: null,            secondaryLabel: null,          trend: '–14 min vs last quarter', trendGood: true,  description: 'Mean time to first agent response on escalated requests.', spark: [] },
      ],
      ticketsByCategory: [
        { name: 'Access Mgmt', value: 348, color: BLUE  },
        { name: 'Hardware',    value: 246, color: GREEN },
        { name: 'Software',    value: 162, color: AMBER },
        { name: 'Network',     value: 192, color: ROSE  },
      ],
      backlogTrend: [
        { month: 'Jan', count: 108, created: 36, resolved: 40 },
        { month: 'Feb', count: 99,  created: 34, resolved: 38 },
        { month: 'Mar', count: 90,  created: 38, resolved: 42 },
        { month: 'Apr', count: 80,  created: 32, resolved: 36 },
        { month: 'May', count: 70,  created: 34, resolved: 38 },
        { month: 'Jun', count: 62,  created: 28, resolved: 32 },
        { month: 'Jul', count: 56,  created: 32, resolved: 36 },
        { month: 'Aug', count: 50,  created: 28, resolved: 32 },
        { month: 'Sep', count: 44,  created: 30, resolved: 34 },
        { month: 'Oct', count: 40,  created: 26, resolved: 30 },
        { month: 'Nov', count: 35,  created: 28, resolved: 32 },
        { month: 'Dec', count: 30,  created: 24, resolved: 28 },
      ],
      weeklyVolume: [
        { day: 'Jan W3', Deflected: 28, Resolved: 68  },
        { day: 'Jan W4', Deflected: 32, Resolved: 76  },
        { day: 'Feb W1', Deflected: 24, Resolved: 62  },
        { day: 'Feb W2', Deflected: 36, Resolved: 82  },
        { day: 'Feb W3', Deflected: 30, Resolved: 70  },
        { day: 'Mar W1', Deflected: 26, Resolved: 64  },
        { day: 'Mar W2', Deflected: 30, Resolved: 72  },
        { day: 'Mar W3', Deflected: 34, Resolved: 78  },
        { day: 'Mar W4', Deflected: 28, Resolved: 66  },
        { day: 'Apr W1', Deflected: 24, Resolved: 60  },
        { day: 'Apr W2', Deflected: 28, Resolved: 68  },
        { day: 'Apr W3', Deflected: 26, Resolved: 64  },
      ],
      automationCoverage: { total: 540, aiResolved: 282, ruleBased: 258 },
    },
  },

  hr: {
    'This week': {
      kpis: [
        { label: 'SLA Compliance',  value: '95%',    secondary: null,           secondaryLabel: null,         trend: '+1% vs last week',    trendGood: true,  description: 'Requests resolved within SLA deadline / total requests this period.', spark: [94,94,95,94,95,95,95] },
        { label: 'Total Requests',   value: '26',     secondary: '1 SLA breached', secondaryLabel: 'SLA breached', trend: '+2 vs last week',  trendGood: false, description: 'Total requests created vs. SLA breaches this period.', spark: [] },
        { label: 'AI resolution rate', value: '36%',    secondary: null,           secondaryLabel: null,         trend: '+1% vs last week',    trendGood: true,  description: 'Share of requests resolved by AI without agent involvement.', spark: [] },
        { label: 'MTTR',            value: '3.4 hrs',secondary: null,           secondaryLabel: null,         trend: '–0.1 hrs vs last week', trendGood: true,description: 'Mean time from request creation to resolution (all requests).', spark: [] },
        { label: 'MTTA',            value: '55 min', secondary: null,           secondaryLabel: null,         trend: '–2 min vs last week', trendGood: true,  description: 'Mean time to first agent response on escalated requests.', spark: [] },
      ],
      ticketsByCategory: [
        { name: 'Leave Requests', value: 17, color: BLUE   },
        { name: 'Benefits',       value: 11, color: GREEN  },
        { name: 'Onboarding',     value: 8,  color: AMBER  },
        { name: 'Payroll',        value: 7,  color: PURPLE },
      ],
      backlogTrend: [
        { month: 'Mon', count: 14, created: 5, resolved: 6 },
        { month: 'Tue', count: 13, created: 6, resolved: 7 },
        { month: 'Wed', count: 12, created: 5, resolved: 6 },
        { month: 'Thu', count: 11, created: 5, resolved: 6 },
        { month: 'Fri', count: 10, created: 4, resolved: 5 },
      ],
      weeklyVolume: [
        { day: 'Mon', Deflected: 1, Resolved: 2 },
        { day: 'Tue', Deflected: 2, Resolved: 4 },
        { day: 'Wed', Deflected: 1, Resolved: 3 },
        { day: 'Thu', Deflected: 1, Resolved: 4 },
        { day: 'Fri', Deflected: 1, Resolved: 2 },
      ],
      automationCoverage: { total: 30, aiResolved: 11, ruleBased: 19 },
    },
    'This month': {
      kpis: [
        { label: 'SLA Compliance',  value: '97%',    secondary: null,           secondaryLabel: null,         trend: '+5% vs last month',    trendGood: true,  description: 'Requests resolved within SLA deadline / total requests this period.', spark: [88,90,92,93,95,96,97] },
        { label: 'Total Requests',   value: '106',    secondary: '5 SLA breached', secondaryLabel: 'SLA breached', trend: '+4 vs last month', trendGood: false, description: 'Total requests created vs. SLA breaches this period.', spark: [] },
        { label: 'AI resolution rate', value: '38%',    secondary: null,           secondaryLabel: null,         trend: '+4% vs last month',    trendGood: true,  description: 'Share of requests resolved by AI without agent involvement.', spark: [] },
        { label: 'MTTR',            value: '3.2 hrs',secondary: null,           secondaryLabel: null,         trend: '+0.2 hrs vs last month', trendGood: false, description: 'Mean time from request creation to resolution (all requests).', spark: [] },
        { label: 'MTTA',            value: '52 min', secondary: null,           secondaryLabel: null,         trend: '–4 min vs last month', trendGood: true,  description: 'Mean time to first agent response on escalated requests.', spark: [] },
      ],
      ticketsByCategory: [
        { name: 'Leave Requests', value: 68, color: BLUE   },
        { name: 'Benefits',       value: 45, color: GREEN  },
        { name: 'Onboarding',     value: 32, color: AMBER  },
        { name: 'Payroll',        value: 28, color: PURPLE },
      ],
      backlogTrend: [
        { month: 'Jan', count: 50, created: 22, resolved: 26 },
        { month: 'Feb', count: 45, created: 20, resolved: 24 },
        { month: 'Mar', count: 40, created: 22, resolved: 26 },
        { month: 'Apr', count: 35, created: 18, resolved: 22 },
        { month: 'May', count: 28, created: 20, resolved: 24 },
        { month: 'Jun', count: 22, created: 16, resolved: 20 },
      ],
      weeklyVolume: [
        { day: 'Mon', Deflected: 4, Resolved: 10 },
        { day: 'Tue', Deflected: 6, Resolved: 14 },
        { day: 'Wed', Deflected: 3, Resolved: 12 },
        { day: 'Thu', Deflected: 5, Resolved: 16 },
        { day: 'Fri', Deflected: 3, Resolved: 8  },
      ],
      automationCoverage: { total: 120, aiResolved: 45, ruleBased: 75 },
    },
    'Last 3 months': {
      kpis: [
        { label: 'SLA Compliance',  value: '95%',    secondary: null,           secondaryLabel: null,          trend: '+8% vs last quarter',    trendGood: true,  description: 'Requests resolved within SLA deadline / total requests this period.', spark: [86,88,90,92,93,94,95] },
        { label: 'Total Requests',   value: '310',    secondary: '14 SLA breached', secondaryLabel: 'SLA breached', trend: '+10 vs last quarter', trendGood: false, description: 'Total requests created vs. SLA breaches this period.', spark: [] },
        { label: 'AI resolution rate', value: '38%',    secondary: null,           secondaryLabel: null,          trend: '+10% vs last quarter',   trendGood: true,  description: 'Share of requests resolved by AI without agent involvement.', spark: [] },
        { label: 'MTTR',            value: '3.2 hrs',secondary: null,           secondaryLabel: null,          trend: '+0.6 hrs vs last quarter', trendGood: false, description: 'Mean time from request creation to resolution (all requests).', spark: [] },
        { label: 'MTTA',            value: '52 min', secondary: null,           secondaryLabel: null,          trend: '–12 min vs last quarter', trendGood: true,  description: 'Mean time to first agent response on escalated requests.', spark: [] },
      ],
      ticketsByCategory: [
        { name: 'Leave Requests', value: 194, color: BLUE   },
        { name: 'Benefits',       value: 128, color: GREEN  },
        { name: 'Onboarding',     value: 90,  color: AMBER  },
        { name: 'Payroll',        value: 80,  color: PURPLE },
      ],
      backlogTrend: [
        { month: 'Jan', count: 68, created: 26, resolved: 30 },
        { month: 'Feb', count: 62, created: 24, resolved: 28 },
        { month: 'Mar', count: 56, created: 27, resolved: 31 },
        { month: 'Apr', count: 50, created: 22, resolved: 26 },
        { month: 'May', count: 44, created: 26, resolved: 30 },
        { month: 'Jun', count: 38, created: 22, resolved: 26 },
        { month: 'Jul', count: 34, created: 24, resolved: 28 },
        { month: 'Aug', count: 30, created: 20, resolved: 24 },
        { month: 'Sep', count: 26, created: 22, resolved: 26 },
        { month: 'Oct', count: 22, created: 18, resolved: 22 },
        { month: 'Nov', count: 18, created: 22, resolved: 26 },
        { month: 'Dec', count: 15, created: 18, resolved: 22 },
      ],
      weeklyVolume: [
        { day: 'Jan W3', Deflected: 14, Resolved: 38 },
        { day: 'Jan W4', Deflected: 18, Resolved: 42 },
        { day: 'Feb W1', Deflected: 12, Resolved: 34 },
        { day: 'Feb W2', Deflected: 20, Resolved: 48 },
        { day: 'Feb W3', Deflected: 16, Resolved: 40 },
        { day: 'Mar W1', Deflected: 14, Resolved: 36 },
        { day: 'Mar W2', Deflected: 16, Resolved: 40 },
        { day: 'Mar W3', Deflected: 18, Resolved: 44 },
        { day: 'Mar W4', Deflected: 14, Resolved: 36 },
        { day: 'Apr W1', Deflected: 12, Resolved: 32 },
        { day: 'Apr W2', Deflected: 14, Resolved: 36 },
        { day: 'Apr W3', Deflected: 12, Resolved: 32 },
      ],
      automationCoverage: { total: 360, aiResolved: 135, ruleBased: 225 },
    },
  },
};

// ─── EA_OVERVIEW_DATA — keyed by [timePeriod] ─────────────────────────────────

const EA_AGENT_SLA_HEALTH = [
  { name: 'Devon Walsh',   initials: 'DW', color: '#7C5EA8', slaHealth: 100, inProgress: 3  },
  { name: 'Jamie Chen',    initials: 'JC', color: '#4273D1', slaHealth: 96,  inProgress: 9  },
  { name: 'Sana Okafor',   initials: 'SO', color: '#9DA09D', slaHealth: 91,  inProgress: 13 },
  { name: 'Priya Nair',    initials: 'PN', color: '#5DA182', slaHealth: 84,  inProgress: 16 },
  { name: 'Tom Reyes',     initials: 'TR', color: '#ECBD85', slaHealth: 79,  inProgress: 11 },
  { name: 'Marcus Rivera', initials: 'MR', color: '#D43D5D', slaHealth: 72,  inProgress: 8  },
];

export const EA_OVERVIEW_DATA = {
  'This week': {
    resolutionTime: [
      { topic: 'Access & Auth',  aiDeflected: 0.3, agentHandled: 2.8 },
      { topic: 'Hardware',       aiDeflected: 0.4, agentHandled: 4.2 },
      { topic: 'Network',        aiDeflected: 0.2, agentHandled: 3.6 },
      { topic: 'Software',       aiDeflected: 0.3, agentHandled: 3.1 },
      { topic: 'Onboarding',     aiDeflected: 0.2, agentHandled: 2.4 },
      { topic: 'Email & Comms',  aiDeflected: 0.2, agentHandled: 1.8 },
      { topic: 'Printing',       aiDeflected: 0.1, agentHandled: 1.5 },
      { topic: 'Other',          aiDeflected: 0.2, agentHandled: 2.1 },
    ],
    intakeChannels: [
      { name: 'Portal', value: 78,  color: BLUE  },
      { name: 'Email',  value: 47,  color: GREEN },
      { name: 'Slack',  value: 36,  color: AMBER },
    ],
    teamWorkloadBySla: [
      { week: 'Mon', resolved: 22, breaches: 0 },
      { week: 'Tue', resolved: 28, breaches: 1 },
      { week: 'Wed', resolved: 24, breaches: 0 },
      { week: 'Thu', resolved: 30, breaches: 1 },
      { week: 'Fri', resolved: 18, breaches: 0 },
    ],
    slaBreachWeeks: [],
    deflectedVsEscalated: [
      { name: 'AI deflected',   value: 48, color: GREEN },
      { name: 'Agent resolved', value: 39, color: BLUE  },
      { name: 'Escalated',      value: 14, color: ROSE  },
    ],
    deflectionByCategory: [
      { category: 'Access & Auth',  deflected: 18, escalated: 14, open: 3 },
      { category: 'Hardware',       deflected: 12, escalated: 16, open: 2 },
      { category: 'Network',        deflected: 14, escalated: 11, open: 2 },
      { category: 'Software',       deflected: 10, escalated: 13, open: 1 },
      { category: 'Onboarding',     deflected: 11, escalated: 6,  open: 2 },
      { category: 'Email & Comms',  deflected: 8,  escalated: 7,  open: 1 },
      { category: 'Printing',       deflected: 6,  escalated: 4,  open: 1 },
      { category: 'Other',          deflected: 4,  escalated: 3,  open: 1 },
    ],
    agentSlaHealth: EA_AGENT_SLA_HEALTH,
    csatTrend: [
      { week: 'Mon', score: 4.1, teamAvg: 4.1 },
      { week: 'Tue', score: 4.2, teamAvg: 4.1 },
      { week: 'Wed', score: 4.1, teamAvg: 4.2 },
      { week: 'Thu', score: 4.3, teamAvg: 4.2 },
      { week: 'Fri', score: 4.2, teamAvg: 4.2 },
    ],
    backlogGrowth: [
      { month: 'Mon', created: 52, aiActioned: 19, agentActioned: 22 },
      { month: 'Tue', created: 48, aiActioned: 18, agentActioned: 22 },
      { month: 'Wed', created: 56, aiActioned: 23, agentActioned: 26 },
      { month: 'Thu', created: 44, aiActioned: 18, agentActioned: 23 },
      { month: 'Fri', created: 38, aiActioned: 16, agentActioned: 20 },
    ],
    channelIntakeResolved: [
      { channel: 'Portal', intake: 78,  resolved: 71  },
      { channel: 'Email',  intake: 47,  resolved: 40  },
      { channel: 'Slack',  intake: 36,  resolved: 32  },
    ],
    slaByPriority: [
      { priority: 'P1 — Critical', compliance: 74 },
      { priority: 'P2 — High',     compliance: 83 },
      { priority: 'P3 — Medium',   compliance: 91 },
      { priority: 'P4 — Low',      compliance: 97 },
    ],
  },
  'This month': {
    resolutionTime: [
      { topic: 'Access & Auth',  aiDeflected: 0.3, agentHandled: 3.4 },
      { topic: 'Hardware',       aiDeflected: 0.5, agentHandled: 5.1 },
      { topic: 'Network',        aiDeflected: 0.3, agentHandled: 4.4 },
      { topic: 'Software',       aiDeflected: 0.4, agentHandled: 3.8 },
      { topic: 'Onboarding',     aiDeflected: 0.2, agentHandled: 2.6 },
      { topic: 'Email & Comms',  aiDeflected: 0.2, agentHandled: 2.0 },
      { topic: 'Printing',       aiDeflected: 0.1, agentHandled: 1.6 },
      { topic: 'Other',          aiDeflected: 0.3, agentHandled: 2.4 },
    ],
    intakeChannels: [
      { name: 'Portal', value: 312, color: BLUE  },
      { name: 'Email',  value: 187, color: GREEN },
      { name: 'Slack',  value: 143, color: AMBER },
    ],
    teamWorkloadBySla: [
      { week: 'Jan W3', resolved: 94,  breaches: 2 },
      { week: 'Jan W4', resolved: 102, breaches: 1 },
      { week: 'Feb W1', resolved: 98,  breaches: 3 },
      { week: 'Feb W2', resolved: 112, breaches: 5 },
      { week: 'Feb W3', resolved: 89,  breaches: 2 },
      { week: 'Mar W1', resolved: 95,  breaches: 1 },
    ],
    slaBreachWeeks: ['Feb W1', 'Feb W2'],
    deflectedVsEscalated: [
      { name: 'AI deflected',   value: 192, color: GREEN },
      { name: 'Agent resolved', value: 156, color: BLUE  },
      { name: 'Escalated',      value: 54,  color: ROSE  },
    ],
    deflectionByCategory: [
      { category: 'Access & Auth',  deflected: 72,  escalated: 56,  open: 10 },
      { category: 'Hardware',       deflected: 48,  escalated: 64,  open: 8  },
      { category: 'Network',        deflected: 56,  escalated: 44,  open: 7  },
      { category: 'Software',       deflected: 40,  escalated: 52,  open: 6  },
      { category: 'Onboarding',     deflected: 44,  escalated: 24,  open: 5  },
      { category: 'Email & Comms',  deflected: 32,  escalated: 28,  open: 4  },
      { category: 'Printing',       deflected: 24,  escalated: 16,  open: 3  },
      { category: 'Other',          deflected: 16,  escalated: 12,  open: 2  },
    ],
    agentSlaHealth: EA_AGENT_SLA_HEALTH,
    csatTrend: [
      { week: 'Jan W3', score: 3.9, teamAvg: 4.0 },
      { week: 'Jan W4', score: 4.0, teamAvg: 4.0 },
      { week: 'Feb W1', score: 4.1, teamAvg: 4.1 },
      { week: 'Feb W2', score: 4.0, teamAvg: 4.1 },
      { week: 'Feb W3', score: 4.2, teamAvg: 4.1 },
      { week: 'Mar W1', score: 4.2, teamAvg: 4.2 },
    ],
    backlogGrowth: [
      { month: 'Jan', created: 210, aiActioned: 78, agentActioned: 97 },
      { month: 'Feb', created: 198, aiActioned: 76, agentActioned: 94 },
      { month: 'Mar', created: 224, aiActioned: 92, agentActioned: 108 },
      { month: 'Apr', created: 187, aiActioned: 80, agentActioned: 95 },
      { month: 'May', created: 175, aiActioned: 78, agentActioned: 89 },
      { month: 'Jun', created: 163, aiActioned: 74, agentActioned: 84 },
    ],
    channelIntakeResolved: [
      { channel: 'Portal', intake: 312, resolved: 284 },
      { channel: 'Email',  intake: 187, resolved: 162 },
      { channel: 'Slack',  intake: 143, resolved: 128 },
    ],
    slaByPriority: [
      { priority: 'P1 — Critical', compliance: 76 },
      { priority: 'P2 — High',     compliance: 85 },
      { priority: 'P3 — Medium',   compliance: 93 },
      { priority: 'P4 — Low',      compliance: 98 },
    ],
  },
  'Last 3 months': {
    resolutionTime: [
      { topic: 'Access & Auth',  aiDeflected: 0.4, agentHandled: 4.2 },
      { topic: 'Hardware',       aiDeflected: 0.6, agentHandled: 5.8 },
      { topic: 'Network',        aiDeflected: 0.3, agentHandled: 5.0 },
      { topic: 'Software',       aiDeflected: 0.4, agentHandled: 4.4 },
      { topic: 'Onboarding',     aiDeflected: 0.2, agentHandled: 2.8 },
      { topic: 'Email & Comms',  aiDeflected: 0.2, agentHandled: 2.2 },
      { topic: 'Printing',       aiDeflected: 0.1, agentHandled: 1.8 },
      { topic: 'Other',          aiDeflected: 0.3, agentHandled: 2.6 },
    ],
    intakeChannels: [
      { name: 'Portal', value: 918, color: BLUE  },
      { name: 'Email',  value: 558, color: GREEN },
      { name: 'Slack',  value: 426, color: AMBER },
    ],
    teamWorkloadBySla: [
      { week: 'Jan W3', resolved: 94,  breaches: 2 },
      { week: 'Jan W4', resolved: 102, breaches: 1 },
      { week: 'Feb W1', resolved: 98,  breaches: 3 },
      { week: 'Feb W2', resolved: 112, breaches: 5 },
      { week: 'Feb W3', resolved: 89,  breaches: 2 },
      { week: 'Mar W1', resolved: 95,  breaches: 1 },
      { week: 'Mar W2', resolved: 108, breaches: 2 },
      { week: 'Mar W3', resolved: 116, breaches: 1 },
      { week: 'Mar W4', resolved: 94,  breaches: 3 },
      { week: 'Apr W1', resolved: 102, breaches: 1 },
      { week: 'Apr W2', resolved: 110, breaches: 2 },
      { week: 'Apr W3', resolved: 98,  breaches: 1 },
    ],
    slaBreachWeeks: ['Feb W2', 'Feb W1', 'Mar W4'],
    deflectedVsEscalated: [
      { name: 'AI deflected',   value: 576, color: GREEN },
      { name: 'Agent resolved', value: 468, color: BLUE  },
      { name: 'Escalated',      value: 162, color: ROSE  },
    ],
    deflectionByCategory: [
      { category: 'Access & Auth',  deflected: 216, escalated: 168, open: 28 },
      { category: 'Hardware',       deflected: 144, escalated: 192, open: 22 },
      { category: 'Network',        deflected: 168, escalated: 132, open: 20 },
      { category: 'Software',       deflected: 120, escalated: 156, open: 16 },
      { category: 'Onboarding',     deflected: 132, escalated: 72,  open: 14 },
      { category: 'Email & Comms',  deflected: 96,  escalated: 84,  open: 12 },
      { category: 'Printing',       deflected: 72,  escalated: 48,  open: 8  },
      { category: 'Other',          deflected: 48,  escalated: 36,  open: 6  },
    ],
    agentSlaHealth: EA_AGENT_SLA_HEALTH,
    csatTrend: [
      { week: 'Jan W3', score: 3.7, teamAvg: 3.8 },
      { week: 'Jan W4', score: 3.9, teamAvg: 3.9 },
      { week: 'Feb W1', score: 4.0, teamAvg: 4.0 },
      { week: 'Feb W2', score: 3.9, teamAvg: 4.0 },
      { week: 'Feb W3', score: 4.1, teamAvg: 4.0 },
      { week: 'Mar W1', score: 4.1, teamAvg: 4.1 },
      { week: 'Mar W2', score: 4.2, teamAvg: 4.1 },
      { week: 'Mar W3', score: 4.1, teamAvg: 4.1 },
      { week: 'Mar W4', score: 4.2, teamAvg: 4.2 },
      { week: 'Apr W1', score: 4.2, teamAvg: 4.2 },
      { week: 'Apr W2', score: 4.3, teamAvg: 4.2 },
      { week: 'Apr W3', score: 4.2, teamAvg: 4.2 },
    ],
    backlogGrowth: [
      { month: 'Jan', created: 630, aiActioned: 230, agentActioned: 294 },
      { month: 'Feb', created: 594, aiActioned: 222, agentActioned: 280 },
      { month: 'Mar', created: 672, aiActioned: 262, agentActioned: 322 },
      { month: 'Apr', created: 561, aiActioned: 228, agentActioned: 275 },
      { month: 'May', created: 525, aiActioned: 220, agentActioned: 259 },
      { month: 'Jun', created: 489, aiActioned: 212, agentActioned: 243 },
      { month: 'Jul', created: 462, aiActioned: 204, agentActioned: 232 },
      { month: 'Aug', created: 441, aiActioned: 198, agentActioned: 222 },
      { month: 'Sep', created: 420, aiActioned: 192, agentActioned: 212 },
      { month: 'Oct', created: 399, aiActioned: 186, agentActioned: 201 },
      { month: 'Nov', created: 378, aiActioned: 178, agentActioned: 191 },
      { month: 'Dec', created: 357, aiActioned: 170, agentActioned: 181 },
    ],
    channelIntakeResolved: [
      { channel: 'Portal', intake: 918, resolved: 836 },
      { channel: 'Email',  intake: 558, resolved: 490 },
      { channel: 'Slack',  intake: 426, resolved: 382 },
    ],
    slaByPriority: [
      { priority: 'P1 — Critical', compliance: 72 },
      { priority: 'P2 — High',     compliance: 82 },
      { priority: 'P3 — Medium',   compliance: 91 },
      { priority: 'P4 — Low',      compliance: 97 },
    ],
  },
};

// ─── Ticket topic volume data (for TopicVolumeCard) ────────────────────────────
// Sorted descending by count — index drives blue shade (0 = darkest)
export const TICKET_TOPICS = [
  { name: 'Access & Auth',  count: 247, sla: 71, spark: [28,32,35,41,38,44,29] },
  { name: 'Hardware',       count: 198, sla: 68, spark: [18,22,26,24,28,31,19] },
  { name: 'Network',        count: 183, sla: 74, spark: [22,19,24,28,25,22,23] },
  { name: 'Software',       count: 156, sla: 69, spark: [15,17,19,22,20,24,19] },
  { name: 'Onboarding',     count: 134, sla: 82, spark: [12,14,16,18,22,20,12] },
  { name: 'Email & Comms',  count: 112, sla: 66, spark: [14,12,16,18,14,16,12] },
  { name: 'Printing',       count:  87, sla: 73, spark: [8, 10,12, 9,11,10, 7] },
  { name: 'Other',          count:  64, sla: 78, spark: [6,  8, 7, 9, 8,10, 6] },
];

// ─── Topic trend heatmap data (12 weeks × 8 topics) ────────────────────────────
// Used by TopicTrendHeatmap in the GA dashboard Overview tab.
export const TOPIC_TREND = [
  { label: 'W1',  'Access & Auth': 52, 'Hardware': 38, 'Network': 41, 'Software': 29, 'Onboarding': 22, 'Email & Comms': 18, 'Printing': 14, 'Other': 10 },
  { label: 'W2',  'Access & Auth': 61, 'Hardware': 44, 'Network': 35, 'Software': 33, 'Onboarding': 28, 'Email & Comms': 21, 'Printing': 16, 'Other': 12 },
  { label: 'W3',  'Access & Auth': 48, 'Hardware': 51, 'Network': 39, 'Software': 31, 'Onboarding': 24, 'Email & Comms': 19, 'Printing': 11, 'Other': 9  },
  { label: 'W4',  'Access & Auth': 74, 'Hardware': 42, 'Network': 46, 'Software': 38, 'Onboarding': 31, 'Email & Comms': 24, 'Printing': 17, 'Other': 14 },
  { label: 'W5',  'Access & Auth': 67, 'Hardware': 39, 'Network': 53, 'Software': 35, 'Onboarding': 19, 'Email & Comms': 22, 'Printing': 13, 'Other': 11 },
  { label: 'W6',  'Access & Auth': 55, 'Hardware': 47, 'Network': 44, 'Software': 40, 'Onboarding': 26, 'Email & Comms': 28, 'Printing': 15, 'Other': 13 },
  { label: 'W7',  'Access & Auth': 82, 'Hardware': 36, 'Network': 38, 'Software': 27, 'Onboarding': 34, 'Email & Comms': 17, 'Printing': 18, 'Other': 8  },
  { label: 'W8',  'Access & Auth': 71, 'Hardware': 55, 'Network': 42, 'Software': 44, 'Onboarding': 29, 'Email & Comms': 31, 'Printing': 12, 'Other': 15 },
  { label: 'W9',  'Access & Auth': 59, 'Hardware': 48, 'Network': 61, 'Software': 36, 'Onboarding': 22, 'Email & Comms': 20, 'Printing': 16, 'Other': 10 },
  { label: 'W10', 'Access & Auth': 64, 'Hardware': 43, 'Network': 49, 'Software': 41, 'Onboarding': 27, 'Email & Comms': 25, 'Printing': 19, 'Other': 12 },
  { label: 'W11', 'Access & Auth': 78, 'Hardware': 52, 'Network': 45, 'Software': 39, 'Onboarding': 32, 'Email & Comms': 23, 'Printing': 14, 'Other': 16 },
  { label: 'W12', 'Access & Auth': 69, 'Hardware': 46, 'Network': 57, 'Software': 43, 'Onboarding': 25, 'Email & Comms': 29, 'Printing': 17, 'Other': 11 },
];

// ─── Daily topic trend data (31 days × 8 topics, May 2026) ────────────────────
// May 1=Fri, weekday pattern: Mon–Fri higher, Sat–Sun lower.
export const TOPIC_TREND_DAILY = [
  // May 1–3 (Fri, Sat, Sun)
  { 'Access & Auth':  9, 'Hardware':  7, 'Network':  8, 'Software':  5, 'Onboarding':  4, 'Email & Comms':  4, 'Printing': 3, 'Other': 2 },
  { 'Access & Auth':  4, 'Hardware':  3, 'Network':  3, 'Software':  2, 'Onboarding':  1, 'Email & Comms':  2, 'Printing': 1, 'Other': 1 },
  { 'Access & Auth':  3, 'Hardware':  2, 'Network':  2, 'Software':  2, 'Onboarding':  1, 'Email & Comms':  1, 'Printing': 1, 'Other': 1 },
  // May 4–8 (Mon–Fri)
  { 'Access & Auth': 14, 'Hardware': 10, 'Network': 11, 'Software':  8, 'Onboarding':  7, 'Email & Comms':  5, 'Printing': 4, 'Other': 3 },
  { 'Access & Auth': 12, 'Hardware':  9, 'Network': 10, 'Software':  7, 'Onboarding':  5, 'Email & Comms':  6, 'Printing': 3, 'Other': 2 },
  { 'Access & Auth': 16, 'Hardware': 11, 'Network':  9, 'Software':  9, 'Onboarding':  6, 'Email & Comms':  5, 'Printing': 4, 'Other': 3 },
  { 'Access & Auth': 13, 'Hardware':  8, 'Network': 12, 'Software':  8, 'Onboarding':  7, 'Email & Comms':  4, 'Printing': 3, 'Other': 2 },
  { 'Access & Auth': 11, 'Hardware': 10, 'Network': 10, 'Software':  6, 'Onboarding':  5, 'Email & Comms':  6, 'Printing': 4, 'Other': 3 },
  // May 9–10 (Sat, Sun)
  { 'Access & Auth':  4, 'Hardware':  3, 'Network':  4, 'Software':  2, 'Onboarding':  2, 'Email & Comms':  2, 'Printing': 1, 'Other': 1 },
  { 'Access & Auth':  3, 'Hardware':  2, 'Network':  3, 'Software':  2, 'Onboarding':  1, 'Email & Comms':  1, 'Printing': 1, 'Other': 1 },
  // May 11–15 (Mon–Fri)
  { 'Access & Auth': 15, 'Hardware': 12, 'Network': 10, 'Software':  9, 'Onboarding':  8, 'Email & Comms':  6, 'Printing': 4, 'Other': 3 },
  { 'Access & Auth': 13, 'Hardware':  9, 'Network': 13, 'Software':  8, 'Onboarding':  6, 'Email & Comms':  5, 'Printing': 3, 'Other': 2 },
  { 'Access & Auth': 18, 'Hardware': 13, 'Network': 11, 'Software': 10, 'Onboarding':  7, 'Email & Comms':  7, 'Printing': 5, 'Other': 3 },
  { 'Access & Auth': 14, 'Hardware': 10, 'Network': 12, 'Software':  9, 'Onboarding':  8, 'Email & Comms':  5, 'Printing': 4, 'Other': 3 },
  { 'Access & Auth': 12, 'Hardware':  8, 'Network':  9, 'Software':  7, 'Onboarding':  5, 'Email & Comms':  6, 'Printing': 3, 'Other': 2 },
  // May 16–17 (Sat, Sun)
  { 'Access & Auth':  5, 'Hardware':  4, 'Network':  3, 'Software':  3, 'Onboarding':  2, 'Email & Comms':  2, 'Printing': 1, 'Other': 1 },
  { 'Access & Auth':  3, 'Hardware':  2, 'Network':  4, 'Software':  2, 'Onboarding':  1, 'Email & Comms':  1, 'Printing': 1, 'Other': 1 },
  // May 18–22 (Mon–Fri)
  { 'Access & Auth': 16, 'Hardware': 11, 'Network': 14, 'Software': 10, 'Onboarding':  9, 'Email & Comms':  7, 'Printing': 5, 'Other': 3 },
  { 'Access & Auth': 11, 'Hardware': 10, 'Network': 10, 'Software':  8, 'Onboarding':  6, 'Email & Comms':  5, 'Printing': 3, 'Other': 2 },
  { 'Access & Auth': 19, 'Hardware': 14, 'Network': 12, 'Software': 11, 'Onboarding':  8, 'Email & Comms':  8, 'Printing': 5, 'Other': 4 },
  { 'Access & Auth': 14, 'Hardware':  9, 'Network': 13, 'Software':  9, 'Onboarding':  7, 'Email & Comms':  6, 'Printing': 4, 'Other': 3 },
  { 'Access & Auth': 12, 'Hardware': 11, 'Network': 10, 'Software':  8, 'Onboarding':  5, 'Email & Comms':  5, 'Printing': 3, 'Other': 2 },
  // May 23–24 (Sat, Sun)
  { 'Access & Auth':  4, 'Hardware':  3, 'Network':  3, 'Software':  2, 'Onboarding':  2, 'Email & Comms':  2, 'Printing': 1, 'Other': 1 },
  { 'Access & Auth':  3, 'Hardware':  2, 'Network':  4, 'Software':  2, 'Onboarding':  1, 'Email & Comms':  1, 'Printing': 1, 'Other': 1 },
  // May 25–29 (Mon–Fri)
  { 'Access & Auth': 17, 'Hardware': 12, 'Network': 13, 'Software': 10, 'Onboarding':  9, 'Email & Comms':  7, 'Printing': 5, 'Other': 4 },
  { 'Access & Auth': 13, 'Hardware': 10, 'Network': 11, 'Software':  9, 'Onboarding':  6, 'Email & Comms':  6, 'Printing': 4, 'Other': 3 },
  { 'Access & Auth': 15, 'Hardware': 11, 'Network': 14, 'Software': 10, 'Onboarding':  8, 'Email & Comms':  5, 'Printing': 4, 'Other': 2 },
  { 'Access & Auth': 12, 'Hardware':  9, 'Network': 10, 'Software':  8, 'Onboarding':  7, 'Email & Comms':  6, 'Printing': 3, 'Other': 3 },
  { 'Access & Auth': 10, 'Hardware':  8, 'Network':  9, 'Software':  7, 'Onboarding':  5, 'Email & Comms':  4, 'Printing': 3, 'Other': 2 },
  // May 30–31 (Sat, Sun)
  { 'Access & Auth':  4, 'Hardware':  3, 'Network':  3, 'Software':  2, 'Onboarding':  2, 'Email & Comms':  2, 'Printing': 1, 'Other': 1 },
  { 'Access & Auth':  3, 'Hardware':  2, 'Network':  3, 'Software':  2, 'Onboarding':  1, 'Email & Comms':  1, 'Printing': 1, 'Other': 1 },
];
