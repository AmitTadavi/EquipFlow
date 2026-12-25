import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import Table from '../../components/common/Table';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Modal from '../../components/common/Modal';
import { useToast } from '../../context/ToastContext';
import { Plus, Search, Edit2, Trash2, Users2, Phone, Award } from 'lucide-react';

export default function OperatorDirectoryPage() {
  const [operators, setOperators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    licenseCertNo: '',
    phone: '',
    experienceYears: 3,
    status: 'AVAILABLE',
  });
  const [submitting, setSubmitting] = useState(false);

  // Delete Confirm
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const { success, error } = useToast();

  const fetchOperators = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/operators');
      setOperators(res.data || []);
    } catch (err) {
      error('Failed to load operator directory.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOperators();
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      fullName: '',
      licenseCertNo: '',
      phone: '',
      experienceYears: 3,
      status: 'AVAILABLE',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (op) => {
    setEditingId(op.id);
    setFormData({
      fullName: op.fullName,
      licenseCertNo: op.licenseCertNo,
      phone: op.phone,
      experienceYears: op.experienceYears,
      status: op.status,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`/admin/operators/${editingId}`, formData);
        success('Operator credentials updated successfully!');
      } else {
        await api.post('/admin/operators', formData);
        success('New certified operator enrolled successfully!');
      }
      setIsModalOpen(false);
      fetchOperators();
    } catch (err) {
      error(err.response?.data?.message || 'Operation failed. Verify certification number uniqueness.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirmId) return;
    try {
      await api.delete(`/admin/operators/${deleteConfirmId}`);
      success('Operator removed from active roster.');
      setDeleteConfirmId(null);
      fetchOperators();
    } catch (err) {
      error(err.response?.data?.message || 'Could not delete operator.');
    }
  };

  const filteredOperators = operators.filter((op) => {
    const matchSearch =
      (op.fullName || '').toLowerCase().includes(search.toLowerCase()) ||
      (op.licenseCertNo || '').toLowerCase().includes(search.toLowerCase()) ||
      (op.phone || '').toLowerCase().includes(search.toLowerCase());

    const matchStatus = statusFilter ? op.status === statusFilter : true;
    return matchSearch && matchStatus;
  });

  const columns = [
    {
      header: 'Operator Name',
      key: 'fullName',
      render: (name) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-semibold text-xs shadow-xs">
            {name ? name.charAt(0).toUpperCase() : 'O'}
          </div>
          <span className="font-semibold text-slate-900">{name}</span>
        </div>
      ),
    },
    {
      header: 'License / Cert #',
      key: 'licenseCertNo',
      render: (cert) => (
        <span className="font-mono text-xs font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
          {cert}
        </span>
      ),
    },
    {
      header: 'Contact Phone',
      key: 'phone',
      render: (phone) => (
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
          <Phone className="w-3.5 h-3.5 text-slate-400" />
          {phone}
        </span>
      ),
    },
    {
      header: 'Experience',
      key: 'experienceYears',
      render: (exp) => (
        <span className="inline-flex items-center gap-1 text-xs text-slate-700 font-medium">
          <Award className="w-3.5 h-3.5 text-amber-500" />
          {exp} Years
        </span>
      ),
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
        <div className="flex items-center justify-end gap-1.5">
          <button
            onClick={() => openEditModal(row)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            title="Edit Operator"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteConfirmId(row.id)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            title="Delete Operator"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Certified Operator Directory</h2>
          <p className="text-xs text-slate-500 mt-0.5">Manage heavy equipment operators, certifications, and dispatch readiness</p>
        </div>
        <Button variant="primary" size="sm" icon={Plus} onClick={openAddModal}>
          Enroll New Operator
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center gap-3">
        <div className="flex-1 w-full">
          <Input
            placeholder="Search by operator name, license number, or phone..."
            icon={Search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-300 text-xs px-3 py-2.5 bg-white text-slate-700 focus:outline-none focus:border-blue-600"
          >
            <option value="">All Duty Statuses</option>
            <option value="AVAILABLE">Available</option>
            <option value="ON_DUTY">On Duty</option>
          </select>

          {(search || statusFilter) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearch('');
                setStatusFilter('');
              }}
            >
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <Table
        columns={columns}
        data={filteredOperators}
        emptyTitle="No operators found"
        emptyDescription="Try adjusting your filter or enroll a new operator."
      />

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Edit Operator Profile' : 'Enroll Certified Operator'}
        subtitle="Operators are managed directly by administration for dispatch compliance."
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" loading={submitting} onClick={handleSubmit}>
              {editingId ? 'Save Profile' : 'Enroll Operator'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="Marcus Vance"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="License / Certification #"
              placeholder="LIC-HE-89211"
              value={formData.licenseCertNo}
              onChange={(e) => setFormData({ ...formData, licenseCertNo: e.target.value })}
              required
            />
            <Input
              label="Phone Number"
              placeholder="+1 (555) 234-8901"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Years of Experience"
              type="number"
              min="0"
              value={formData.experienceYears}
              onChange={(e) => setFormData({ ...formData, experienceYears: parseInt(e.target.value) || 0 })}
              required
            />
            <Select
              label="Availability Status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              options={[
                { value: 'AVAILABLE', label: 'AVAILABLE (Ready)' },
                { value: 'ON_DUTY', label: 'ON_DUTY (In Field)' },
              ]}
            />
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="Confirm Operator Removal"
        subtitle="This action will remove the operator from the certified roster."
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setDeleteConfirmId(null)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleDelete}>
              Remove Operator
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">
          Are you sure you want to remove this operator? Make sure they are not actively assigned to any field deployment.
        </p>
      </Modal>
    </div>
  );
}
