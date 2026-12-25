import React from 'react';

const statusConfig = {
  // Equipment / Operator Availability
  AVAILABLE: {
    label: 'Available',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    dot: 'bg-emerald-500',
  },
  DEPLOYED: {
    label: 'Deployed',
    classes: 'bg-blue-50 text-blue-700 border-blue-200/80',
    dot: 'bg-blue-500',
  },
  ON_DUTY: {
    label: 'On Duty',
    classes: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    dot: 'bg-indigo-500',
  },
  MAINTENANCE: {
    label: 'In Maintenance',
    classes: 'bg-amber-50 text-amber-700 border-amber-200/80',
    dot: 'bg-amber-500',
  },

  // Booking Pipeline
  PENDING: {
    label: 'Pending Dispatch',
    classes: 'bg-amber-50 text-amber-700 border-amber-200/80',
    dot: 'bg-amber-500',
  },
  ASSIGNED: {
    label: 'Assigned',
    classes: 'bg-cyan-50 text-cyan-700 border-cyan-200/80',
    dot: 'bg-cyan-500',
  },
  IN_TRANSIT: {
    label: 'In Transit',
    classes: 'bg-purple-50 text-purple-700 border-purple-200/80',
    dot: 'bg-purple-500',
  },
  ACTIVE: {
    label: 'Active Deployment',
    classes: 'bg-blue-50 text-blue-700 border-blue-200/80',
    dot: 'bg-blue-500',
  },
  COMPLETED: {
    label: 'Completed',
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    dot: 'bg-emerald-500',
  },

  // Maintenance record status
  SCHEDULED: {
    label: 'Scheduled',
    classes: 'bg-amber-50 text-amber-700 border-amber-200/80',
    dot: 'bg-amber-500',
  },

  // Roles
  ADMIN: {
    label: 'Administrator',
    classes: 'bg-violet-50 text-violet-700 border-violet-200/80',
    dot: 'bg-violet-500',
  },
  CUSTOMER: {
    label: 'Customer',
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
    dot: 'bg-slate-500',
  },
};

export default function StatusBadge({ status, showDot = true, size = 'sm', className = '' }) {
  const normStatus = (status || '').toUpperCase();
  const config = statusConfig[normStatus] || {
    label: status || 'Unknown',
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
    dot: 'bg-slate-400',
  };

  const sizeClasses = size === 'xs'
    ? 'text-[11px] px-2 py-0.5 gap-1.5'
    : 'text-xs px-2.5 py-1 gap-1.5';

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border shadow-xs select-none ${sizeClasses} ${config.classes} ${className}`}
    >
      {showDot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${config.dot}`} />}
      {config.label}
    </span>
  );
}
