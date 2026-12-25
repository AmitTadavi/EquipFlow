import React from 'react';

export default function DistributionBar({
  title,
  subtitle,
  segments = [],
  total,
  className = '',
}) {
  const calculatedTotal = total || segments.reduce((acc, curr) => acc + (curr.value || 0), 0);

  return (
    <div className={`p-5 rounded-xl bg-white border border-slate-200/80 shadow-xs ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h4 className="text-sm font-semibold text-slate-800">{title}</h4>
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
          Total: {calculatedTotal}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden flex shadow-inner">
        {calculatedTotal === 0 ? (
          <div className="w-full bg-slate-200" />
        ) : (
          segments.map((seg, idx) => {
            const percentage = Math.max(0, (seg.value / calculatedTotal) * 100);
            if (percentage === 0) return null;
            return (
              <div
                key={seg.label || idx}
                style={{ width: `${percentage}%` }}
                className={`${seg.color || 'bg-blue-500'} transition-all duration-300 relative group`}
                title={`${seg.label}: ${seg.value} (${percentage.toFixed(1)}%)`}
              />
            );
          })
        )}
      </div>

      {/* Legend */}
      <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
        {segments.map((seg, idx) => {
          const percentage = calculatedTotal > 0 ? ((seg.value / calculatedTotal) * 100).toFixed(0) : 0;
          return (
            <div key={seg.label || idx} className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${seg.color || 'bg-blue-500'}`} />
              <span className="font-medium text-slate-700">{seg.label}:</span>
              <span className="text-slate-500">{seg.value} ({percentage}%)</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
