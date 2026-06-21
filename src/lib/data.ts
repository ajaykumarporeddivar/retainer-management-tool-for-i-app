export const clients = [
  { id: 1, name: "Client 1", retainers: [{ id: 1, amount: 1000, dueDate: "2024-09-30" }] },
  { id: 2, name: "Client 2", retainers: [{ id: 2, amount: 2000, dueDate: "2024-09-30" }] },
  { id: 3, name: "Client 3", retainers: [{ id: 3, amount: 3000, dueDate: "2024-09-30" }] },
];

export const deliverables = [
  { id: 1, clientId: 1, name: "Deliverable 1", status: "Pending" },
  { id: 2, clientId: 1, name: "Deliverable 2", status: "In Progress" },
  { id: 3, clientId: 2, name: "Deliverable 3", status: "Completed" },
];

export const payments = [
  { id: 1, clientId: 1, amount: 1000, paymentDate: "2024-09-15" },
  { id: 2, clientId: 2, amount: 2000, paymentDate: "2024-09-20" },
  { id: 3, clientId: 3, amount: 3000, paymentDate: "2024-09-25" },
];

export const metrics = [
  { id: 'pipeline', label: 'Pipeline Value', value: '$486K', change: '+18.4%', trend: 'up', detail: 'Expansion-ready value this quarter' },
  { id: 'cycle', label: 'Cycle Time', value: '2.1d', change: '-31%', trend: 'down', detail: 'Median time from intake to decision' },
]

export const records = [
  { id: 'rec_001', name: 'Primary workflow intake', customer: 'Current workspace', status: 'queued', owner: 'Operations', value: 82000, priority: 'high', confidence: 96, cycleTime: '1.8d', nextStep: 'Prepare owner-ready output', notes: 'Generated contract fallback preserved deploy compatibility.', createdAt: '2026-05-01' },
  { id: 'rec_002', name: 'Risk review queue', customer: 'Current workspace', status: 'in_review', owner: 'Revenue', value: 64000, priority: 'medium', confidence: 88, cycleTime: '2.4d', nextStep: 'Resolve missing evidence', notes: 'Canonical record shape supports dashboard and feature screens.', createdAt: '2026-05-03' },
  { id: 'rec_003', name: 'Client-ready package', customer: 'Current workspace', status: 'approved', owner: 'Success', value: 41000, priority: 'medium', confidence: 91, cycleTime: '2.0d', nextStep: 'Export report', notes: 'Workflow output is ready for buyer review.', createdAt: '2026-05-04' },
]

export const activity = [
  { id: 'evt_1', title: 'Workflow intake normalized', actor: 'NEXUS OS', timestamp: '2026-05-23T10:30:00Z', status: 'queued' },
  { id: 'evt_2', title: 'Deploy contract checked', actor: 'BUILD gate', timestamp: '2026-05-23T10:45:00Z', status: 'approved' },
]
