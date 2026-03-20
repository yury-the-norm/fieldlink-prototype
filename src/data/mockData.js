// FieldLINK 2.0 — Mock Data

export const PROJECT_INFO = {
  name: "The Main Project",
  subtitle: "Innovation • Santa Clara • Block • Baycrest",
  units: 286,
  nrsf: "243,182",
  type: "IIIA WRAP",
  segments: [
    { id: "A", label: "Seg A", date: "9/30/25" },
    { id: "B", label: "Seg B", date: "10/20/25" },
    { id: "C", label: "Seg C", date: "11/30/25" },
    { id: "D", label: "Seg D", date: "12/22/25" },
  ],
};

export const DATABASE_PROGRESS = {
  total: { value: 62, label: "Total", tasks: 2158, completed: 1337 },
  segments: [
    { id: "A", label: "Seg A", value: 78 },
    { id: "B", label: "Seg B", value: 55 },
    { id: "C", label: "Seg C", value: 44 },
    { id: "D", label: "Seg D", value: 21 },
  ],
  checklists: [
    { name: "Structural Steel", value: 80 },
    { name: "Exterior", value: 47 },
    { name: "MEPS", value: 0 },
    { name: "Framing", value: 64 },
    { name: "Finishes", value: 18 },
  ],
  tasks: [
    { name: "Inspection", value: 91 },
    { name: "Structural", value: 80 },
    { name: "Paint", value: 63 },
    { name: "Plumbing", value: 44 },
    { name: "Electrical", value: 37 },
    { name: "HVAC", value: 21 },
  ],
};

export const TEAM_STATUS = [
  {
    id: 1,
    checklist: "Structural Steel",
    assignee: { name: "John Doe", initials: "JD", color: "#336EC7", photo: "https://randomuser.me/api/portraits/men/32.jpg" },
    status: "green",
    lastUpdate: "0.5d ago",
    count7d: 42,
    count30d: 223,
    total: 504,
    done: 44,
    pct: 44,
  },
  {
    id: 2,
    checklist: "Exterior",
    assignee: { name: "James Smith", initials: "JS", color: "#2F8C33", photo: "https://randomuser.me/api/portraits/men/41.jpg" },
    status: "green",
    lastUpdate: "0.8d ago",
    count7d: 102,
    count30d: 237,
    total: 504,
    done: 237,
    pct: 47,
  },
  {
    id: 3,
    checklist: "MEPS",
    assignee: { name: "Pete Rose", initials: "PR", color: "#E07A00", photo: "https://randomuser.me/api/portraits/men/55.jpg" },
    status: "orange",
    lastUpdate: "4d ago",
    count7d: 0,
    count30d: 102,
    total: 268,
    done: 0,
    pct: 0,
  },
  {
    id: 4,
    checklist: "Framing",
    assignee: { name: "Frank Tub", initials: "FT", color: "#7F77DD", photo: "https://randomuser.me/api/portraits/men/22.jpg" },
    status: "green",
    lastUpdate: "0.2d ago",
    count7d: 0,
    count30d: 67,
    total: 514,
    done: 330,
    pct: 64,
  },
  {
    id: 5,
    checklist: "Finishes",
    assignee: { name: "Stan White", initials: "SW", color: "#D83535", photo: "https://randomuser.me/api/portraits/men/76.jpg" },
    status: "red",
    lastUpdate: "12d ago",
    count7d: 5,
    count30d: 67,
    total: 504,
    done: 91,
    pct: 18,
  },
  {
    id: 6,
    checklist: "Peter Wang",
    assignee: { name: "Peter Wang", initials: "PW", color: "#1C3867", photo: "https://randomuser.me/api/portraits/men/88.jpg" },
    status: "orange",
    lastUpdate: "3d ago",
    count7d: 8,
    count30d: 88,
    total: 322,
    done: 88,
    pct: 27,
  },
];

export const SCHEDULE_HEALTH = {
  contingencyStart: 44,
  contingencyRemaining: 20,
  daysToTCO: 86,
};

export const MILESTONES = [
  { id: 1, name: "Roof Seal", goalDate: "9/1/25", doneDate: "9/10/25", variance: +9, status: "late" },
  { id: 2, name: "Framing Complete", goalDate: "10/15/25", doneDate: "10/12/25", variance: -3, status: "early" },
  { id: 3, name: "MEP Rough-In", goalDate: "11/1/25", doneDate: null, variance: null, status: "pending" },
  { id: 4, name: "Drywall", goalDate: "11/20/25", doneDate: null, variance: null, status: "pending" },
  { id: 5, name: "TCO Inspection", goalDate: "12/22/25", doneDate: null, variance: null, status: "pending" },
];

export const CHECKLIST_DETAIL = {
  1: {
    name: "Structural Steel",
    assignee: "John Doe",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    status: "In-Progress",
    progress: 44,
    total: 504, done: 223,
    nextMilestone: "12/30/2024",
    milestoneVariance: -5,
    recentActivity: [
      { date: "Dec 9", count: 12, note: "Level 3 units 301-312" },
      { date: "Dec 8", count: 8, note: "Level 2 corridor joints" },
      { date: "Dec 7", count: 15, note: "Beam connections B-Wing" },
    ],
    segments: [
      { name: "Seg A", done: 120, total: 126 },
      { name: "Seg B", done: 65, total: 126 },
      { name: "Seg C", done: 28, total: 126 },
      { name: "Seg D", done: 10, total: 126 },
    ],
  },
};
