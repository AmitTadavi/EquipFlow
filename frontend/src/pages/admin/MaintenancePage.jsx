import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import Table from '../../components/common/Table';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Modal from '../../components/common/Modal';
import StatCard from '../../components/common/StatCard';
import { useToast } from '../../context/ToastContext';
import { Wrench, Plus, CheckCircle2, DollarSign, Calendar, RefreshCw } from 'lucide-react';

export default function MaintenancePage() {
  const [maintenanceList, setMaintenanceList] = useState([]);
  const [equipmentList, setEquipmentList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Schedule Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    equipmentId: '',
    serviceType: '',
    scheduledDate: new Date().toISOString().split('T')[0],
    cost: '',
    status: 'SCHEDULED',
  });
  const [submitting, setSubmitting] = useState(false);

  // Complete Modal
  const [completeRecord, setCompleteRecord] = useState(null);
  const [finalCost, setFinalCost] = useState('');
  const [completing, setCompleting] = useState(false);

  const { success, error } = useToast();

  const loadData = async () => {
    setLoading(true);
    try {
      const [maintRes, eqRes] = await Promise.all([
        api.get('/admin/maintenance'),
        api.get('/admin/equipment'),
      ]);
      setMaintenanceList(maintRes.data || []);
      setEquipmentList(eqRes.data || []);
    } catch (err) {
      error('Failed to load maintenance records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleScheduleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.equipmentId) {
      error('Please select an equipment unit.');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/admin/maintenance', {
        ...formData,
        equipmentId: Number(formData.equipmentId),
        cost: formData.cost ? parseFloat(formData.cost) : 0,
      });
      success('Maintenance job scheduled successfully! Asset tagged for workshop attention.');
      setIsModalOpen(false);
      loadData();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to schedule maintenance.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCompleteSubmit = async (e) => {
    e.preventDefault();
    if (!completeRecord) return;
    setCompleting(true);
    try {
      await api.post(`/admin/maintenance/${completeRecord.id}/complete`, {
        cost: finalCost ? parseFloat(finalCost) : completeRecord.cost,
      });
      success('Maintenance marked COMPLETED. Equipment restored to AVAILABLE condition.');
      setCompleteRecord(null);
      loadData();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to complete maintenance.');
    } finally {
      setCompleting(false);
    }
  };

  // Metrics
  const totalSpend = maintenanceList
    .filter((m) => m.status === 'COMPLETED')
    .reduce((sum, m) => sum + (parseFloat(m.cost) || 0), 0);

  const scheduledCount = maintenanceList.filter((m) => m.status === 'SCHEDULED').length;
  const completedCount = maintenanceList.filter((m) => m.status === 'COMPLETED').length;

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
      header: 'Service / Maintenance Task',
      key: 'serviceType',
      render: (srv) => <span className="text-xs font-medium text-slate-700">{srv}</span>,
    },
    {
      header: 'Scheduled Date',
      key: 'scheduledDate',
      render: (dt) => (
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          {dt}
        </span>
      ),
    },
    {
      header: 'Cost',
      key: 'cost',
      render: (cost) => <span className="font-semibold text-slate-900 text-xs">{formatCurrency(cost)}</span>,
    },
    {
      header: 'Status',
      key: 'status',
      render: (st) => <StatusBadge status={st} />,
    },
    {
      header: 'Actions',
      key: 'actions',
      align: 'right',
      render: (_, row) => (
        <div>
          {row.status === 'SCHEDULED' && (
            <Button
              variant="outline"
              size="sm"
              icon={CheckCircle2}
              onClick={() => {
                setCompleteRecord(row);
                setFinalCost(row.cost);
              }}
            >
              Mark Completed
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Equipment Maintenance</h2>
          <p className="text-xs text-slate-500 mt-0.5">Manage preventative servicing, workshop work orders, and capital repair expenditures</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" icon={RefreshCw} onClick={loadData} loading={loading}>
            Refresh
          </Button>
          <Button variant="primary" size="sm" icon={Plus} onClick={() => setIsModalOpen(true)}>
            Schedule Service
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Completed Spend"
          value={formatCurrency(totalSpend)}
          subtitle="Realized maintenance expenditures"
          icon={DollarSign}
          color="amber"
        />
        <StatCard
          title="Pending Work Orders"
          value={scheduledCount}
          subtitle="Assets currently due or in service"
          icon={Wrench}
          color="indigo"
        />
        <StatCard
          title="Completed Services"
          value={completedCount}
          subtitle="Successfully audited inspections"
          icon={CheckCircle2}
          color="emerald"
        />
      </div>

      {/* Table */}
      <Table
        columns={columns}
        data={maintenanceList}
        emptyTitle="No maintenance records"
        emptyDescription="Schedule a preventative service to track repairs and servicing budgets."
      />

      {/* Schedule Maintenance Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Schedule Equipment Service"
        subtitle="Scheduling will optionally flag available equipment into MAINTENANCE status."
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" loading={submitting} onClick={handleScheduleSubmit}>
              Confirm Work Order
            </Button>
          </>
        }
      >
        <form onSubmit={handleScheduleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Select Equipment Unit <span className="text-rose-500">*</span>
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
                  {eq.serialNumber} - {eq.name} ({eq.status})
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Service / Maintenance Description"
            placeholder="e.g. 500-Hour Hydraulic Fluid Flushing & Filter Service"
            value={formData.serviceType}
            onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Scheduled Date"
              type="date"
              value={formData.scheduledDate}
              onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
              required
            />
            <Input
              label="Estimated Cost ($)"
              type="number"
              step="0.01"
              placeholder="1250.00"
              value={formData.cost}
              onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
            />
          </div>
        </form>
      </Modal>

      {/* Complete Maintenance Modal */}
      <Modal
        isOpen={!!completeRecord}
        onClose={() => setCompleteRecord(null)}
        title="Complete Maintenance Order"
        subtitle={`Confirm conclusion of servicing for ${completeRecord?.equipmentName} (${completeRecord?.equipmentSerialNumber})`}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setCompleteRecord(null)}>
              Cancel
            </Button>
            <Button variant="success" size="sm" loading={completing} onClick={handleCompleteSubmit}>
              Finalize &amp; Return Asset to Fleet
            </Button>
          </>
        }
      >
        <form onSubmit={handleCompleteSubmit} className="space-y-4">
          <p className="text-xs text-slate-600">
            Completing this maintenance work order will reset the equipment asset status back to <span className="font-semibold text-emerald-700">AVAILABLE</span> for dispatch.
          </p>

          <Input
            label="Final Actual Cost ($)"
            type="number"
            step="0.01"
            value={finalCost}
            onChange={(e) => setFinalCost(e.target.value)}
            required
          />
        </form>
      </Modal>
    </div>
  );
}
