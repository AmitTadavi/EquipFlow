import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const titleMap = {
  '/admin/dashboard': 'Executive Overview & Operations KPIs',
  '/admin/equipment': 'Equipment Inventory & Fleet Status',
  '/admin/operators': 'Certified Operator Directory',
  '/admin/bookings': 'Customer Booking Pipeline',
  '/admin/dispatch': 'Dispatch & Asset Assignments',
  '/track': 'Live Deployment Tracking',
  '/admin/maintenance': 'Maintenance Scheduling & Service Records',
  '/admin/usage': 'Fuel & Energy Consumption Logs',
  '/admin/users': 'System User & Identity Management',
  '/admin/analytics': 'Operational Expenses & Cost Analytics',
  '/customer/portal': 'Customer Rental Portal & Self-Service',
};

export default function DashboardLayout() {
  const location = useLocation();
  const title = titleMap[location.pathname] || 'EquipFlow';

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header title={title} />
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50/50">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
