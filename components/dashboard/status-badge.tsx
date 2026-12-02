'use client'

import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

type StatusType =
  | 'planning'
  | 'in_progress'
  | 'on_hold'
  | 'completed'
  | 'cancelled'
  | 'pending'
  | 'in_production'
  | 'quality_check'
  | 'queued'
  | 'failed'
  | 'passed'
  | 'scheduled'
  | 'delayed'
  | 'open'
  | 'resolved'
  | 'closed'
  | 'assigned'
  | 'draft'
  | 'sent'
  | 'paid'
  | 'overdue'
  | 'critical'
  | 'high'
  | 'medium'
  | 'low'

const statusConfig: Record<string, { label: string; className: string; icon?: string }> = {
  // Project statuses
  planning: {
    label: 'Planning',
    className: 'bg-gradient-to-r from-sky-100 to-sky-50 text-sky-700 border-sky-200 shadow-sm hover:shadow-md',
    icon: '📋'
  },
  in_progress: {
    label: 'In Progress',
    className: 'bg-gradient-to-r from-amber-100 to-amber-50 text-amber-700 border-amber-200 shadow-sm hover:shadow-md',
    icon: '⚡'
  },
  on_hold: {
    label: 'On Hold',
    className: 'bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 border-slate-200 shadow-sm hover:shadow-md',
    icon: '⏸️'
  },
  completed: {
    label: 'Completed',
    className: 'bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-700 border-emerald-200 shadow-sm hover:shadow-md',
    icon: '✅'
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-gradient-to-r from-rose-100 to-rose-50 text-rose-700 border-rose-200 shadow-sm hover:shadow-md',
    icon: '❌'
  },
  // Manufacturing statuses
  pending: {
    label: 'Pending',
    className: 'bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 border-slate-200 shadow-sm hover:shadow-md',
    icon: '⏳'
  },
  in_production: {
    label: 'In Production',
    className: 'bg-gradient-to-r from-amber-100 to-amber-50 text-amber-700 border-amber-200 shadow-sm hover:shadow-md',
    icon: '🏭'
  },
  quality_check: {
    label: 'Quality Check',
    className: 'bg-gradient-to-r from-sky-100 to-sky-50 text-sky-700 border-sky-200 shadow-sm hover:shadow-md',
    icon: '🔍'
  },
  queued: {
    label: 'Queued',
    className: 'bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 border-slate-200 shadow-sm hover:shadow-md',
    icon: '📝'
  },
  failed: {
    label: 'Failed',
    className: 'bg-gradient-to-r from-rose-100 to-rose-50 text-rose-700 border-rose-200 shadow-sm hover:shadow-md',
    icon: '⚠️'
  },
  passed: {
    label: 'Passed',
    className: 'bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-700 border-emerald-200 shadow-sm hover:shadow-md',
    icon: '✅'
  },
  // Installation statuses
  scheduled: {
    label: 'Scheduled',
    className: 'bg-gradient-to-r from-sky-100 to-sky-50 text-sky-700 border-sky-200 shadow-sm hover:shadow-md',
    icon: '📅'
  },
  delayed: {
    label: 'Delayed',
    className: 'bg-gradient-to-r from-rose-100 to-rose-50 text-rose-700 border-rose-200 shadow-sm hover:shadow-md',
    icon: '⏰'
  },
  // Maintenance statuses
  open: {
    label: 'Open',
    className: 'bg-gradient-to-r from-amber-100 to-amber-50 text-amber-700 border-amber-200 shadow-sm hover:shadow-md',
    icon: '🔧'
  },
  resolved: {
    label: 'Resolved',
    className: 'bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-700 border-emerald-200 shadow-sm hover:shadow-md',
    icon: '✨'
  },
  closed: {
    label: 'Closed',
    className: 'bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 border-slate-200 shadow-sm hover:shadow-md',
    icon: '🔒'
  },
  assigned: {
    label: 'Assigned',
    className: 'bg-gradient-to-r from-sky-100 to-sky-50 text-sky-700 border-sky-200 shadow-sm hover:shadow-md',
    icon: '👤'
  },
  // Invoice statuses
  draft: {
    label: 'Draft',
    className: 'bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 border-slate-200 shadow-sm hover:shadow-md',
    icon: '📄'
  },
  sent: {
    label: 'Sent',
    className: 'bg-gradient-to-r from-sky-100 to-sky-50 text-sky-700 border-sky-200 shadow-sm hover:shadow-md',
    icon: '📤'
  },
  paid: {
    label: 'Paid',
    className: 'bg-gradient-to-r from-emerald-100 to-emerald-50 text-emerald-700 border-emerald-200 shadow-sm hover:shadow-md',
    icon: '💰'
  },
  overdue: {
    label: 'Overdue',
    className: 'bg-gradient-to-r from-rose-100 to-rose-50 text-rose-700 border-rose-200 shadow-sm hover:shadow-md',
    icon: '⚠️'
  },
  // Priority levels
  critical: {
    label: 'Critical',
    className: 'bg-gradient-to-r from-rose-100 to-rose-50 text-rose-700 border-rose-200 shadow-sm hover:shadow-md',
    icon: '🚨'
  },
  high: {
    label: 'High',
    className: 'bg-gradient-to-r from-amber-100 to-amber-50 text-amber-700 border-amber-200 shadow-sm hover:shadow-md',
    icon: '📈'
  },
  medium: {
    label: 'Medium',
    className: 'bg-gradient-to-r from-sky-100 to-sky-50 text-sky-700 border-sky-200 shadow-sm hover:shadow-md',
    icon: '📊'
  },
  low: {
    label: 'Low',
    className: 'bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 border-slate-200 shadow-sm hover:shadow-md',
    icon: '📉'
  },
}

interface StatusBadgeProps {
  status: StatusType | string
  className?: string
  showIcon?: boolean
}

export function StatusBadge({ status, className, showIcon = true }: StatusBadgeProps) {
  const config = statusConfig[status] || {
    label: status,
    className: 'bg-gradient-to-r from-slate-100 to-slate-50 text-slate-700 border-slate-200 shadow-sm hover:shadow-md',
  }

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition-all duration-200',
        config.className,
        className
      )}
    >
      {showIcon && config.icon && (
        <motion.span
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="text-xs"
        >
          {config.icon}
        </motion.span>
      )}
      {config.label}
    </motion.span>
  )
}
