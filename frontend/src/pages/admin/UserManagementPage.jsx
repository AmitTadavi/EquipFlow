import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import Table from '../../components/common/Table';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import StatCard from '../../components/common/StatCard';
import { useToast } from '../../context/ToastContext';
import { Users, Search, Shield, Building2, Calendar, RefreshCw } from 'lucide-react';

export default function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const { error } = useToast();

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data || []);
    } catch (err) {
      error('Failed to load user accounts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const adminCount = users.filter((u) => u.role === 'ADMIN').length;
  const customerCount = users.filter((u) => u.role === 'CUSTOMER').length;

  const filteredUsers = users.filter((u) => {
    return (
      (u.fullName || '').toLowerCase().includes(search.toLowerCase()) ||
      (u.email || '').toLowerCase().includes(search.toLowerCase()) ||
      (u.role || '').toLowerCase().includes(search.toLowerCase())
    );
  });

  const columns = [
    {
      header: 'User Identity',
      key: 'fullName',
      render: (name, row) => (
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-xs ${
            row.role === 'ADMIN' ? 'bg-violet-100 text-violet-700 border border-violet-200' : 'bg-slate-100 text-slate-700 border border-slate-200'
          }`}>
            {name ? name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <p className="font-semibold text-slate-900">{name}</p>
            <p className="text-xs text-slate-500 font-mono">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'System Role',
      key: 'role',
      render: (role) => <StatusBadge status={role} />,
    },
    {
      header: 'Registered Date',
      key: 'createdAt',
      render: (dt) => (
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          {dt ? new Date(dt).toLocaleDateString() : '—'}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">System User Management</h2>
          <p className="text-xs text-slate-500 mt-0.5">Audit identity profiles, security roles, and registered customer credentials</p>
        </div>
        <Button variant="outline" size="sm" icon={RefreshCw} onClick={fetchUsers} loading={loading}>
          Refresh
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Registered Accounts"
          value={users.length}
          subtitle="All platform identities"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="System Administrators"
          value={adminCount}
          subtitle="Operations & dispatch control"
          icon={Shield}
          color="purple"
        />
        <StatCard
          title="Registered Customers"
          value={customerCount}
          subtitle="Enterprise rental clients"
          icon={Building2}
          color="emerald"
        />
      </div>

      {/* Search Bar */}
      <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs max-w-md">
        <Input
          placeholder="Filter by name, email, or role..."
          icon={Search}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <Table
        columns={columns}
        data={filteredUsers}
        emptyTitle="No users found"
        emptyDescription="No registered user profiles matched your search."
      />
    </div>
  );
}
