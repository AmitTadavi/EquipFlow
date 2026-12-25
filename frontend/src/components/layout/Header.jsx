import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User, Search, Shield, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Header({ title }) {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-white border-b border-slate-200/80 px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-bold text-slate-800 tracking-tight">{title || 'Dashboard'}</h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Quick Tracking Button */}
        <button
          onClick={() => navigate('/track')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 transition-colors"
        >
          <Search className="w-3.5 h-3.5 text-slate-500" />
          <span>Track Code</span>
        </button>

        {/* User Profile Pill */}
        <div className="h-6 w-px bg-slate-200 mx-1" />

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 font-semibold text-xs shadow-xs">
            {isAdmin ? <Shield className="w-4 h-4 text-blue-600" /> : <Building2 className="w-4 h-4 text-emerald-600" />}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-semibold text-slate-800 leading-tight">{user?.fullName || 'User'}</p>
            <p className="text-[11px] text-slate-400 capitalize">{user?.role?.toLowerCase() || 'account'}</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          title="Sign Out"
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors ml-1"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
