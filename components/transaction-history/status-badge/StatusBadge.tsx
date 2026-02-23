import './StatusBadge.scss';

type BadgeType =
  | 'success'
  | 'approved'
  | 'failed'
  | 'pending'
  | 'live'
  | 'inactive'
  | 'na'
  | 'trialing'
  | 'paused'
  | 'cancelled'
  | 'expired'
  | 'pending-activation'
  | 'active'
  | 'upcoming-renewal'
  | 'overdue'
  | 'due'
  | 'refunded'
  | 'chargeback-disputed'
  | 'partially-paid'
  | 'payment-retry-scheduled'
  | 'completed'
  | 'pending-payment'
  | 'link-expired'
  | 'pre-auth-success'
  | 'capture-success'
  | 'pre-auth-failed'
  | 'capture-failed';

const labelToTypeMap: Record<string, BadgeType> = {
  success: 'success',
  approved: 'approved',
  failed: 'failed',
  pending: 'pending',
  live: 'live',
  inactive: 'inactive',
  na: 'na',
  trialing: 'trialing',
  paused: 'paused',
  cancelled: 'cancelled',
  expired: 'expired',
  'pending activation': 'pending-activation',
  active: 'active',
  'upcoming renewal': 'upcoming-renewal',
  overdue: 'overdue',
  due: 'due',
  refunded: 'refunded',
  'chargeback/ disputed': 'chargeback-disputed',
  'partially paid': 'partially-paid',
  'payment retry scheduled': 'payment-retry-scheduled',
  completed: 'completed',
  'pending payment': 'pending-payment',
  'link expired' : 'link-expired',
  'pre auth success' : 'pre-auth-success',
  'capture success' : 'capture-success',
  'pre auth failed' : 'pre-auth-failed',
  'capture failed' : 'capture-failed',
};

function mapLabelToType(label: string): BadgeType {
  const normalized = label.trim().toLowerCase();
  return labelToTypeMap[normalized] || 'na';
}

export default function StatusBadge({ label }: { label: string }) {
  const type = mapLabelToType(label);
  return <div className={`status-badge ${type}`}>{label}</div>;
}
