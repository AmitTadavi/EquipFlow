import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import Table from '../../components/common/Table';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import StatCard from '../../components/common/StatCard';
import { useToast } from '../../context/ToastContext';
import { Fuel, Plus, DollarSign, Zap, Calendar, Trash2, RefreshCw } from 'lucide-react';

export default function UsageLogsPage() {
  const [logs, setLogs] = useState([]);
  const [equipmentList, setEquipmentList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    equipmentId: '',
    fuelOrPowerUnits: '',
    cost: '',
    loggedDate: new Date().toISOString().split('T')[0],
  });
  const [submitting, setSubmitting] = useState(false);

  const { success, error } = useToast();

  const loadData = async () => {
    setLoading(true);
    try {
      const [logsRes, eqRes] = await Promise.all([
        api.get('/admin/usage'),
        api.get('/admin/equipment'),
      ]);
      setLogs(logsRes.data || []);
      setEquipmentList(eqRes.data || []);
    } catch (err) {
      error('Failed to load fuel and energy logs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.equipmentId) {
      error('Please select an equipment unit.');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/admin/usage', {
        equipmentId: Number(formData.equipmentId),
        fuelOrPowerUnits: parseFloat(formData.fuelOrPowerUnits),
        cost: parseFloat(formData.cost),
        loggedDate: formData.loggedDate,
      });

      success('Fuel / Energy log recorded successfully!');
      setIsModalOpen(false);
      setFormData({
        equipmentId: '',
        fuelOrPowerUnits: '',
        cost: '',
        loggedDate: new Date().toISOString().split('T')[0],
      });
      loadData();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to record usage log.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/usage/${id}`);
      success('Log entry deleted.');
      loadData();
    } catch (err) {
      error('Failed to delete usage log.');
    }
  };

  // Metrics
  const totalCost = logs.reduce((sum, l) => sum + (parseFloat(l.cost) || 0), 0);
  const totalUnits = logs.reduce((sum, l) => sum + (parseFloat(l.fuelOrPowerUnits) || 0), 0);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(val || 0);
  };

  const columns = [
    {
      header: 'Equipment Asset',
      key: 'equipmentName',
      render: (name, row) => (
        <div>
          <p className="font-semibold text-slate-900">{name}</p>
          <p className="text-xs text-slate-500 font-mono">{row.equipmentSerialNumber} • {row.equipmentCategory}</p>
        </div>
      ),
    },
    {
      header: 'Consumed Units',
      key: 'fuelOrPowerUnits',
      render: (units) => (
        <span className="font-medium text-slate-800 text-xs">
          {units} Units (L / kWh)
        </span>
      ),
    },
    {
      header: 'Expense Amount',
      key: 'cost',
      render: (cost) => <span className="font-semibold text-slate-900 text-xs">{formatCurrency(cost)}</span>,
    },
    {
      header: 'Logged Date',
      key: 'loggedDate',
      render: (dt) => (
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          {dt}
        </span>
      ),
    },
    {
      header: 'Actions',
      key: 'actions',
      align: 'right',
      render: (_, row) => (
        <button
          onClick={() => handleDelete(row.id)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
          title="Delete Log"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Fuel &amp; Energy Logs</h2>
          <p className="text-xs text-slate-500 mt-0.5">Track diesel fuel and electric power consumption per equipment deployment</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" icon={RefreshCw} onClick={loadData} loading={loading}>
            Refresh
          </Button>
          <Button variant="primary" size="sm" icon={Plus} onClick={() => setIsModalOpen(true)}>
            Record Consumption Log
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Energy Spend"
          value={formatCurrency(totalCost)}
          subtitle="Aggregate fuel & utility expenses"
          icon={DollarSign}
          color="amber"
        />
        <StatCard
          title="Total Units Consumed"
          value={`${totalUnits.toFixed(1)} Units`}
          subtitle="Cumulative Liters & Kilowatt-Hours"
          icon={Zap}
          color="blue"
        />
        <StatCard
          title="Log Entries Count"
          value={logs.length}
          subtitle="Total operational consumption reports"
          icon={Fuel}
          color="indigo"
        />
      </div>

      {/* Table */}
      <Table
        columns={columns}
        data={logs}
        emptyTitle="No consumption logs"
        emptyDescription="Record diesel or electric energy consumption to track unit-level operational expenses."
      />

      {/* Log Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Record Energy / Fuel Consumption"
        subtitle="Log metered diesel fuel or power utility draw for an active or returned equipment unit."
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" loading={submitting} onClick={handleSubmit}>
              Save Log
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Select Equipment Asset <span className="text-rose-500">*</span>
            </label>
            <select
              value={formData.equipmentId}
              onChange={(e) => setFormData({ ...formData, equipmentId: e.target.value })}
              className="w-full rounded-lg border border-slate-300 text-xs px-3 py-2.5 bg-white text-slate-700 focus:outline-none focus:border-blue-600"
              required
            >
              <option value="">-- Choose Equipment Unit --</option>
              {equipmentList.map((eq) => (
                <option key={eq.id} value={eq.id}>
                  {eq.serialNumber} - {eq.name} ({eq.category})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Fuel / Power Units (L / kWh)"
              type="number"
              step="0.1"
              placeholder="180.0"
              value={formData.fuelOrPowerUnits}
              onChange={(e) => setFormData({ ...formData, fuelOrPowerUnits: e.target.value })}
              required
            />
            <Input
              label="Cost Amount ($)"
              type="number"
              step="0.01"
              placeholder="630.00"
              value={formData.cost}
              onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
              required
            />
          </div>

          <Input
            label="Consumption Date"
            type="date"
            value={formData.loggedDate}
            onChange={(e) => setFormData({ ...formData, loggedDate: e.target.value })}
            required
          />
        </form>
      </Modal>
    </div>
  );
}
