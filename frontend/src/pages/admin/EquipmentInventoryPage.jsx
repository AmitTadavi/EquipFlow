import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import Table from '../../components/common/Table';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Modal from '../../components/common/Modal';
import { useToast } from '../../context/ToastContext';
import { Plus, Search, Edit2, Trash2, Filter, Truck } from 'lucide-react';

export default function EquipmentInventoryPage() {
  const [equipmentList, setEquipmentList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    serialNumber: '',
    name: '',
    category: '',
    capacitySpec: '',
    depotLocation: '',
    status: 'AVAILABLE',
  });
  const [submitting, setSubmitting] = useState(false);

  // Delete Confirmation Modal
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const { success, error } = useToast();

  const fetchEquipment = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/equipment');
      setEquipmentList(res.data || []);
    } catch (err) {
      error('Failed to load equipment inventory.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  const openAddModal = () => {
    setEditingId(null);
    setFormData({
      serialNumber: '',
      name: '',
      category: '',
      capacitySpec: '',
      depotLocation: '',
      status: 'AVAILABLE',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setFormData({
      serialNumber: item.serialNumber,
      name: item.name,
      category: item.category,
      capacitySpec: item.capacitySpec,
      depotLocation: item.depotLocation,
      status: item.status,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingId) {
        await api.put(`/admin/equipment/${editingId}`, formData);
        success('Equipment unit updated successfully!');
      } else {
        await api.post('/admin/equipment', formData);
        success('New equipment unit registered successfully!');
      }
      setIsModalOpen(false);
      fetchEquipment();
    } catch (err) {
      error(err.response?.data?.message || 'Operation failed. Please verify input fields.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirmId) return;
    try {
      await api.delete(`/admin/equipment/${deleteConfirmId}`);
      success('Equipment record removed successfully.');
      setDeleteConfirmId(null);
      fetchEquipment();
    } catch (err) {
      error(err.response?.data?.message || 'Could not delete equipment. Check if it is currently assigned.');
    }
  };

  const filteredEquipment = equipmentList.filter((item) => {
    const matchSearch =
      (item.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (item.serialNumber || '').toLowerCase().includes(search.toLowerCase()) ||
      (item.depotLocation || '').toLowerCase().includes(search.toLowerCase());

    const matchCategory = categoryFilter ? item.category === categoryFilter : true;
    const matchStatus = statusFilter ? item.status === statusFilter : true;

    return matchSearch && matchCategory && matchStatus;
  });

  const categories = Array.from(new Set(equipmentList.map((e) => e.category).filter(Boolean)));

  const columns = [
    {
      header: 'Serial No.',
      key: 'serialNumber',
      render: (serial) => (
        <span className="font-mono font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
          {serial}
        </span>
      ),
    },
    {
      header: 'Equipment Name & Spec',
      key: 'name',
      render: (name, row) => (
        <div>
          <p className="font-semibold text-slate-900">{name}</p>
          <p className="text-xs text-slate-500">{row.capacitySpec}</p>
        </div>
      ),
    },
    {
      header: 'Category',
      key: 'category',
      render: (cat) => <span className="text-xs font-medium text-slate-700">{cat}</span>,
    },
    {
      header: 'Depot Location',
      key: 'depotLocation',
      render: (loc) => <span className="text-xs text-slate-600">{loc}</span>,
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
            title="Edit Equipment"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteConfirmId(row.id)}
            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            title="Delete Equipment"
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
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Equipment Inventory</h2>
          <p className="text-xs text-slate-500 mt-0.5">Manage heavy equipment units, availability statuses, and depot allocations</p>
        </div>
        <Button variant="primary" size="sm" icon={Plus} onClick={openAddModal}>
          Register New Equipment
        </Button>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs flex flex-col md:flex-row items-center gap-3">
        <div className="flex-1 w-full">
          <Input
            placeholder="Search by serial number, name, or depot..."
            icon={Search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-slate-300 text-xs px-3 py-2.5 bg-white text-slate-700 focus:outline-none focus:border-blue-600"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-300 text-xs px-3 py-2.5 bg-white text-slate-700 focus:outline-none focus:border-blue-600"
          >
            <option value="">All Statuses</option>
            <option value="AVAILABLE">Available</option>
            <option value="DEPLOYED">Deployed</option>
            <option value="MAINTENANCE">In Maintenance</option>
          </select>

          {(search || categoryFilter || statusFilter) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearch('');
                setCategoryFilter('');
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
        data={filteredEquipment}
        emptyTitle="No equipment found"
        emptyDescription="Try adjusting your search criteria or register a new equipment unit."
      />

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingId ? 'Edit Equipment Unit' : 'Register New Equipment'}
        subtitle="Ensure serial numbers conform to standard company depot nomenclature."
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" loading={submitting} onClick={handleSubmit}>
              {editingId ? 'Save Changes' : 'Register Unit'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Serial Number"
              placeholder="EQ-CAT-101"
              value={formData.serialNumber}
              onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
              required
            />
            <Input
              label="Equipment Name"
              placeholder="Caterpillar 320 GC Excavator"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Category"
              placeholder="Excavator, Generator, AV Rig..."
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
            />
            <Input
              label="Depot Location"
              placeholder="Depot A - North Bay"
              value={formData.depotLocation}
              onChange={(e) => setFormData({ ...formData, depotLocation: e.target.value })}
              required
            />
          </div>

          <Input
            label="Capacity / Technical Specification"
            placeholder="20-Ton Operating Weight, 1.2 m³ Bucket"
            value={formData.capacitySpec}
            onChange={(e) => setFormData({ ...formData, capacitySpec: e.target.value })}
            required
          />

          <Select
            label="Initial Availability Status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            options={[
              { value: 'AVAILABLE', label: 'AVAILABLE (Ready for Dispatch)' },
              { value: 'DEPLOYED', label: 'DEPLOYED (In Field)' },
              { value: 'MAINTENANCE', label: 'MAINTENANCE (Workshop)' },
            ]}
          />
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="Confirm Equipment Deletion"
        subtitle="This action will permanently remove the equipment record from the registry."
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setDeleteConfirmId(null)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleDelete}>
              Delete Equipment
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">
          Are you sure you want to remove this equipment item? Make sure there are no active assignments or outstanding bookings linked to this asset.
        </p>
      </Modal>
    </div>
  );
}
