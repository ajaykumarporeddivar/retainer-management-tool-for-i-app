export interface Client {
  id: string;
  name: string;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  status: 'active' | 'inactive' | 'on_hold';
  createdAt: string;
  updatedAt: string;
}

export interface Retainer {
  id: string;
  clientId: string;
  name: string;
  amount: number;
  billingCycle: 'monthly' | 'quarterly' | 'annually';
  startDate: string; // YYYY-MM-DD
  endDate: string | null; // YYYY-MM-DD, null if ongoing
  status: 'active' | 'paused' | 'cancelled' | 'completed';
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Deliverable {
  id: string;
  retainerId: string;
  clientId: string;
  name: string;
  description: string;
  dueDate: string; // YYYY-MM-DD
  status: 'pending' | 'in_progress' | 'under_review' | 'completed' | 'on_hold';
  priority: 'low' | 'medium' | 'high';
  assignedTo: string;
  completedAt: string | null;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  invoiceId: string;
  clientId: string;
  amount: number;
  paymentDate: string; // YYYY-MM-DD
  method: 'bank_transfer' | 'upi' | 'cash' | 'cheque';
  status: 'paid' | 'pending' | 'failed';
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  clientId: string;
  retainerId: string;
  invoiceNumber: string;
  amount: number;
  issueDate: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
  status: 'pending' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface NavItem {
  id: string;
  name: string;
  href: string;
  icon: string; // Lucide icon name
}

export interface Metric {
  id: string;
  name: string;
  value: number;
  change: number; // percentage change
  trend: 'up' | 'down' | 'neutral';
}

export interface ActivityLog {
  id: string;
  timestamp: string; // ISO string
  activity: string;
  entityType: 'client' | 'retainer' | 'deliverable' | 'invoice' | 'payment';
  entityId: string;
  user: string;
}

export interface Record {
  id: string;
  name: string;
  description: string;
  status: string;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  tags: string[];
}