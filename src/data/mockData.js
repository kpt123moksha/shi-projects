export const programMetadata = {
  appName: 'SKILLTRACE',
  programFullName: 'National Skill Traceability & Outcome Intelligence Platform',
  department: 'Ministry of Skill Development and Entrepreneurship (MSDE)',
  initiative: 'National Skilling Mission & Verifiable Trainee Framework',
  currentFiscalYear: 'FY 2025-26',
  systemStatus: 'Operational',
  lastSync: '2026-08-28 10:15 IST',
  version: 'v2.4-rc1 (IEEE Finalist Build)',
};

export const nationalOverviewStats = [
  {
    id: 'total_enrolled',
    label: 'Total Candidates Mobilized',
    value: '1,428,950',
    change: '+12.4%',
    changeType: 'positive',
    subtext: 'vs previous quarter',
    iconName: 'Users',
    accent: 'blue',
  },
  {
    id: 'certified',
    label: 'NSQF Certified Trainees',
    value: '1,192,420',
    change: '83.4%',
    changeType: 'neutral',
    subtext: 'certification passing rate',
    iconName: 'Award',
    accent: 'emerald',
  },
  {
    id: 'placed_verified',
    label: 'Verified Placements',
    value: '918,340',
    change: '77.0%',
    changeType: 'positive',
    subtext: 'EPFO & ESIC wage verified',
    iconName: 'Briefcase',
    accent: 'indigo',
  },
  {
    id: 'attrition_risk',
    label: 'Active Attrition Alerts',
    value: '14,210',
    change: '-3.2%',
    changeType: 'positive',
    subtext: 'flagged for intervention',
    iconName: 'AlertTriangle',
    accent: 'amber',
  },
];

export const demoNotifications = [
  {
    id: 'notif-1',
    title: 'EPFO Verification Batch #4092 Cleared',
    time: '12 mins ago',
    unread: true,
    category: 'Verification',
  },
  {
    id: 'notif-2',
    title: 'Early Warning: 42 candidates at risk in District Ranchi batch B4',
    time: '1 hour ago',
    unread: true,
    category: 'Risk Alert',
  },
  {
    id: 'notif-3',
    title: 'New Green Hydrogen & EV Tech Course Registry published',
    time: '3 hours ago',
    unread: false,
    category: 'Registry',
  },
];

export const userProfile = {
  name: 'Dr. Rajeshwar Sharma',
  role: 'Joint Secretary & Mission Director',
  avatarInitials: 'RS',
  department: 'PMKVY / DGT Monitoring Cell',
  location: 'Shram Shakti Bhawan, New Delhi',
};
