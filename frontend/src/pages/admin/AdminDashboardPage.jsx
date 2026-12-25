import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import StatCard from '../../components/common/StatCard';
import DistributionBar from '../../components/common/DistributionBar';
import Table from '../../components/common/Table';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import { Truck, Users2, CalendarCheck, DollarSign, Send, ArrowUpRight, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [activeAssignments, setActiveAssignments] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, assignRes, bookingsRes] = await Promise.all([
        api.get('/admin/analytics/dashboard'),
        api.get('/admin/assignments/active'),
        api.get('/admin/bookings'),
      ]);
      setStats(statsRes.data);
      setActiveAssignments(assignRes.data || []);
      setRecentBookings((bookingsRes.data || []).slice(0, 5));
    } catch (err) {
      console.error('Error fetching admin dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val || 0);
  };

  // Distribution segments
  const equipmentSegments = stats?.equipmentStatusDistribution
    ? [
        { label: 'Available', value: stats.equipmentStatusDistribution.AVAILABLE || 0, color: 'bg-emerald-500' },
        { label: 'Deployed', value: stats.equipmentStatusDistribution.DEPLOYED || 0, color: 'bg-blue-500' },
        { label: 'Maintenance', value: stats.equipmentStatusDistribution.MAINTENANCE || 0, color: 'bg-amber-500' },
      ]
    : [];

  const bookingSegments = stats?.bookingPipelineDistribution
    ? [
        { label: 'Pending', value: stats.bookingPipelineDistribution.PENDING || 0, color: 'bg-amber-500' },
        { label: 'Assigned', value: stats.bookingPipelineDistribution.ASSIGNED || 0, color: 'bg-cyan-500' },
        { label: 'In Transit', value: stats.bookingPipelineDistribution.IN_TRANSIT || 0, color: 'bg-purple-500' },
        { label: 'Active', value: stats.bookingPipelineDistribution.ACTIVE || 0, color: 'bg-blue-500' },
        { label: 'Completed', value: stats.bookingPipelineDistribution.COMPLETED || 0, color: 'bg-emerald-500' },
      ]
    : [];

  const assignmentColumns = [
    {
      header: 'Tracking Code',
      key: 'trackingCode',
      render: (code) => (
        <span className="font-mono font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
          {code}
        </span>
      ),
    },
    {
      header: 'Equipment',
      key: 'equipmentName',
      render: (name, row) => (
        <div>
          <p className="font-semibold text-slate-800">{name}</p>
          <p className="text-xs text-slate-500">{row.equipmentSerialNumber} • {row.equipmentCategory}</p>
        </div>
      ),
    },
    {
      header: 'Operator',
      key: 'operatorName',
      render: (name, row) => (
        <div>
          <p className="font-medium text-slate-800">{name}</p>
          <p className="text-xs text-slate-500">{row.operatorPhone}</p>
        </div>
      ),
    },
    {
      header: 'Site Address',
      key: 'siteAddress',
      render: (addr) => <span className="text-xs text-slate-600 truncate max-w-xs block">{addr}</span>,
    },
    {
      header: 'Status',
      key: 'status',
      render: (st) => <StatusBadge status={st} />,
    },
  ];

  const bookingColumns = [
    {
      header: 'Tracking Code',
      key: 'trackingCode',
      render: (code) => (
        <span className="font-mono font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
          {code}
        </span>
      ),
    },
    {
      header: 'Customer',
      key: 'customerName',
      render: (name, row) => (
        <div>
          <p className="font-semibold text-slate-800">{name}</p>
          <p className="text-xs text-slate-500">{row.customerEmail}</p>
        </div>
      ),
    },
    {
      header: 'Category',
      key: 'equipmentCategory',
      render: (cat) => <span className="text-xs font-medium text-slate-700">{cat}</span>,
    },
    {
      header: 'Duration',
      key: 'durationDays',
      render: (days) => <span className="text-xs text-slate-600">{days} Days</span>,
    },
    {
      header: 'Status',
      key: 'status',
      render: (st) => <StatusBadge status={st} />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header Row with Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Operations Center</h2>
          <p className="text-xs text-slate-500 mt-0.5">Real-time status across fleet, certified personnel, and active rental requests</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" icon={RefreshCw} onClick={fetchDashboardData} loading={loading}>
            Refresh
          </Button>
          <Button variant="primary" size="sm" icon={Send} onClick={() => navigate('/admin/dispatch')}>
            Dispatch Equipment
          </Button>
        </div>
      </div>

      {/* 4 KPI StatCards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Available Equipment"
          value={stats?.availableEquipmentCount ?? '—'}
          subtitle={`Out of ${stats?.totalEquipmentCount || 0} total fleet units`}
          icon={Truck}
          color="emerald"
        />
        <StatCard
          title="Operators On Duty"
          value={stats?.operatorsOnDutyCount ?? '—'}
          subtitle={`Out of ${stats?.totalOperatorsCount || 0} certified operators`}
          icon={Users2}
          color="blue"
        />
        <StatCard
          title="Active Rentals"
          value={stats?.activeRentalsCount ?? '—'}
          subtitle={`${stats?.totalBookingsCount || 0} total booking requests`}
          icon={CalendarCheck}
          color="indigo"
        />
        <StatCard
          title="Total Operational Spend"
          value={formatCurrency(stats?.totalOperationalExpenses)}
          subtitle="Maintenance + Fuel/Power"
          icon={DollarSign}
          color="amber"
        />
      </div>

      {/* 2 Visual Distribution Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DistributionBar
          title="Equipment Fleet Status Breakdown"
          subtitle="Unit availability across all depot zones"
          segments={equipmentSegments}
          total={stats?.totalEquipmentCount}
        />
        <DistributionBar
          title="Booking Pipeline Progression"
          subtitle="Customer requests across dispatch stages"
          segments={bookingSegments}
          total={stats?.totalBookingsCount}
        />
      </div>

      {/* Active Assignments Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Active Field Deployments</h3>
            <p className="text-xs text-slate-500">Currently dispatched equipment paired with certified operators</p>
          </div>
          <Button variant="ghost" size="sm" icon={ArrowUpRight} onClick={() => navigate('/admin/dispatch')}>
            Manage Dispatch
          </Button>
        </div>
        <Table
          columns={assignmentColumns}
          data={activeAssignments}
          emptyTitle="No active assignments"
          emptyDescription="All equipment and certified operators are currently stationed at depots."
        />
      </div>

      {/* Recent Bookings Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Recent Customer Bookings</h3>
            <p className="text-xs text-slate-500">Latest rental requests received from customers</p>
          </div>
          <Button variant="ghost" size="sm" icon={ArrowUpRight} onClick={() => navigate('/admin/bookings')}>
            View All Bookings
          </Button>
        </div>
        <Table
          columns={bookingColumns}
          data={recentBookings}
          emptyTitle="No recent bookings"
          emptyDescription="Customer rental requests will appear here once submitted."
        />
      </div>
    </div>
  );
}
