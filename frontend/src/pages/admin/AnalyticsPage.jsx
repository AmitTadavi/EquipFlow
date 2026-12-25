import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import StatCard from '../../components/common/StatCard';
import DistributionBar from '../../components/common/DistributionBar';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { BarChart3, Wrench, Fuel, DollarSign, Zap, RefreshCw, Layers } from 'lucide-react';

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  const { error } = useToast();

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/analytics/expenses');
      setAnalytics(res.data);
    } catch (err) {
      error('Failed to load operational expenses analytics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(val || 0);
  };

  // Segments for Maintenance vs Fuel Bar
  const expenseSegments = analytics
    ? [
        {
          label: 'Maintenance & Servicing',
          value: parseFloat(analytics.totalMaintenanceSpend) || 0,
          color: 'bg-amber-500',
        },
        {
          label: 'Fuel & Utility Energy',
          value: parseFloat(analytics.totalFuelPowerSpend) || 0,
          color: 'bg-blue-500',
        },
      ]
    : [];

  const columns = [
    {
      header: 'Equipment Category',
      key: 'category',
      render: (cat) => (
        <span className="font-semibold text-slate-800 text-xs">
          {cat}
        </span>
      ),
    },
    {
      header: 'Maintenance Spend',
      key: 'maintenanceCost',
      render: (val) => (
        <span className="text-amber-700 font-medium text-xs">
          {formatCurrency(val)}
        </span>
      ),
    },
    {
      header: 'Fuel / Energy Spend',
      key: 'fuelCost',
      render: (val) => (
        <span className="text-blue-700 font-medium text-xs">
          {formatCurrency(val)}
        </span>
      ),
    },
    {
      header: 'Total Category Expense',
      key: 'totalCost',
      render: (val) => (
        <span className="font-bold text-slate-900 text-xs">
          {formatCurrency(val)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Operational Analytics &amp; Expenses</h2>
          <p className="text-xs text-slate-500 mt-0.5">Comprehensive audit of equipment upkeep, fluid consumption, and lifecycle costs</p>
        </div>
        <Button variant="outline" size="sm" icon={RefreshCw} onClick={fetchAnalytics} loading={loading}>
          Recalculate Metrics
        </Button>
      </div>

      {/* KPI StatCards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Operating Expense"
          value={formatCurrency(analytics?.totalExpenses)}
          subtitle="Combined operational footprint"
          icon={DollarSign}
          color="emerald"
        />
        <StatCard
          title="Maintenance Upkeep"
          value={formatCurrency(analytics?.totalMaintenanceSpend)}
          subtitle="Workshop servicing & parts"
          icon={Wrench}
          color="amber"
        />
        <StatCard
          title="Fuel & Utility Draw"
          value={formatCurrency(analytics?.totalFuelPowerSpend)}
          subtitle="Field power consumption spend"
          icon={Fuel}
          color="blue"
        />
        <StatCard
          title="Energy Units Consumed"
          value={`${(analytics?.totalFuelPowerUnits || 0).toFixed(1)} Units`}
          subtitle="Metered Liters & kWh"
          icon={Zap}
          color="purple"
        />
      </div>

      {/* Visual Cost Allocation Bar */}
      <DistributionBar
        title="Expense Allocation: Maintenance vs. Fuel & Utility"
        subtitle="Proportional breakdown of enterprise operations expenditure"
        segments={expenseSegments}
        total={parseFloat(analytics?.totalExpenses || 0)}
      />

      {/* Category Breakdown Table */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-slate-600" />
          <h3 className="text-sm font-bold text-slate-900">Expenses by Equipment Category</h3>
        </div>
        <Table
          columns={columns}
          data={analytics?.categoryExpenses || []}
          emptyTitle="No category expense data"
          emptyDescription="Log maintenance or fuel usage to generate category-level expense distributions."
        />
      </div>
    </div>
  );
}
