import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Truck,
  Users2,
  CalendarCheck,
  Send,
  Navigation,
  Wrench,
  Fuel,
  Users,
  BarChart3,
  BookmarkCheck,
  ShieldCheck,
  Building,
} from 'lucide-react';

export default function Sidebar() {
  const { isAdmin } = useAuth();

  const adminNavItems = [
    { label: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Equipment Inventory', path: '/admin/equipment', icon: Truck },
    { label: 'Operator Directory', path: '/admin/operators', icon: Users2 },
    { label: 'Booking Pipeline', path: '/admin/bookings', icon: CalendarCheck },
    { label: 'Dispatch & Assignments', path: '/admin/dispatch', icon: Send },
    { label: 'Live Deployment Tracking', path: '/track', icon: Navigation },
    { label: 'Equipment Maintenance', path: '/admin/maintenance', icon: Wrench },
    { label: 'Fuel & Energy Logs', path: '/admin/usage', icon: Fuel },
    { label: 'User Management', path: '/admin/users', icon: Users },
    { label: 'Operational Analytics', path: '/admin/analytics', icon: BarChart3 },
  ];

  const customerNavItems = [
    { label: 'Customer Portal', path: '/customer/portal', icon: BookmarkCheck },
    { label: 'Live Tracking', path: '/track', icon: Navigation },
  ];

  const navItems = isAdmin ? adminNavItems : customerNavItems;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 select-none">
      {/* Brand Header */}
      <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-800 bg-slate-950/60">
        <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-blue-500/20">
          EF
        </div>
        <div>
          <span className="font-bold text-white text-base tracking-tight leading-none block">EquipFlow</span>
          <span className="text-[10px] text-blue-400 font-semibold uppercase tracking-widest block mt-0.5">Enterprise Ops</span>
        </div>
      </div>

      {/* Role Indicator Banner */}
      <div className="px-5 py-3 border-b border-slate-800/80 bg-slate-900/50 flex items-center justify-between text-xs">
        <span className="text-slate-400 font-medium">Access Tier:</span>
        <span className={`px-2 py-0.5 rounded text-[11px] font-semibold uppercase tracking-wide flex items-center gap-1 ${
          isAdmin ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
        }`}>
          {isAdmin ? <ShieldCheck className="w-3 h-3" /> : <Building className="w-3 h-3" />}
          {isAdmin ? 'System Admin' : 'Customer'}
        </span>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-800 text-[11px] text-slate-500 text-center">
        EquipFlow Enterprise v1.0.0
      </div>
    </aside>
  );
}
