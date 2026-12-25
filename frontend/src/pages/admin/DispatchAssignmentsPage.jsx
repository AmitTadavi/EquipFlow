import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import Table from '../../components/common/Table';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import Select from '../../components/common/Select';
import { useToast } from '../../context/ToastContext';
import { Send, CheckCircle2, Truck, Users2, Calendar, MapPin, RefreshCw } from 'lucide-react';

export default function DispatchAssignmentsPage() {
  const [activeAssignments, setActiveAssignments] = useState([]);
  const [allAssignments, setAllAssignments] = useState([]);
  const [pendingBookings, setPendingBookings] = useState([]);
  const [availableEquipment, setAvailableEquipment] = useState([]);
  const [availableOperators, setAvailableOperators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submittingDispatch, setSubmittingDispatch] = useState(false);
  const [viewMode, setViewMode] = useState('ACTIVE'); // 'ACTIVE' or 'ALL'

  // Dispatch Form State
  const [selectedBookingId, setSelectedBookingId] = useState('');
  const [selectedEquipmentId, setSelectedEquipmentId] = useState('');
  const [selectedOperatorId, setSelectedOperatorId] = useState('');

  const { success, error } = useToast();

  const loadData = async () => {
    setLoading(true);
    try {
      const [actRes, allRes, bookRes, eqRes, opRes] = await Promise.all([
        api.get('/admin/assignments/active'),
        api.get('/admin/assignments'),
        api.get('/admin/bookings?status=PENDING'),
        api.get('/admin/equipment?status=AVAILABLE'),
        api.get('/admin/operators?status=AVAILABLE'),
      ]);

      setActiveAssignments(actRes.data || []);
      setAllAssignments(allRes.data || []);
      setPendingBookings(bookRes.data || []);
      setAvailableEquipment(eqRes.data || []);
      setAvailableOperators(opRes.data || []);
    } catch (err) {
      error('Failed to load dispatch datasets.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDispatch = async (e) => {
    e.preventDefault();
    if (!selectedBookingId || !selectedEquipmentId || !selectedOperatorId) {
      error('Please select a booking, an equipment unit, and a certified operator.');
      return;
    }

    setSubmittingDispatch(true);
    try {
      await api.post('/admin/assignments', {
        bookingId: Number(selectedBookingId),
        equipmentId: Number(selectedEquipmentId),
        operatorId: Number(selectedOperatorId),
      });

      success('Field deployment dispatched successfully! Equipment set to DEPLOYED and Operator set to ON_DUTY.');
      setSelectedBookingId('');
      setSelectedEquipmentId('');
      setSelectedOperatorId('');
      loadData();
    } catch (err) {
      error(err.response?.data?.message || 'Dispatch failed.');
    } finally {
      setSubmittingDispatch(false);
    }
  };

  const handleComplete = async (assignmentId) => {
    try {
      await api.post(`/admin/assignments/${assignmentId}/complete`);
      success('Deployment marked COMPLETED. Equipment and Operator returned to AVAILABLE status!');
      loadData();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to complete assignment.');
    }
  };

  // Find currently selected booking details to highlight matching category
  const activeBooking = pendingBookings.find((b) => String(b.id) === String(selectedBookingId));

  const columns = [
    {
      header: 'Tracking Code',
      key: 'trackingCode',
      render: (code) => (
        <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
          {code}
        </span>
      ),
    },
    {
      header: 'Assigned Equipment',
      key: 'equipmentName',
      render: (name, row) => (
        <div>
          <p className="font-semibold text-slate-900">{name}</p>
          <p className="text-xs text-slate-500">{row.equipmentSerialNumber} • {row.equipmentCategory}</p>
        </div>
      ),
    },
    {
      header: 'Certified Operator',
      key: 'operatorName',
      render: (name, row) => (
        <div>
          <p className="font-medium text-slate-900">{name}</p>
          <p className="text-xs text-slate-500">{row.operatorPhone}</p>
        </div>
      ),
    },
    {
      header: 'Destination Site',
      key: 'siteAddress',
      render: (addr) => (
        <span className="text-xs text-slate-700 truncate max-w-xs block">
          {addr}
        </span>
      ),
    },
    {
      header: 'Dispatched Date',
      key: 'assignedDate',
      render: (dt) => (
        <span className="text-xs text-slate-500">
          {dt ? new Date(dt).toLocaleString() : '—'}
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
        <div>
          {row.status === 'ACTIVE' && (
            <Button
              variant="success"
              size="sm"
              icon={CheckCircle2}
              onClick={() => handleComplete(row.id)}
            >
              Complete Trip &amp; Release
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
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Dispatch &amp; Operator Assignments</h2>
          <p className="text-xs text-slate-500 mt-0.5">Pair available industrial equipment with certified operators to fulfill customer bookings</p>
        </div>
        <Button variant="outline" size="sm" icon={RefreshCw} onClick={loadData} loading={loading}>
          Refresh Roster
        </Button>
      </div>

      {/* Dispatch Creator Card */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
          <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700">
            <Send className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">New Deployment Dispatch</h3>
            <p className="text-xs text-slate-500">Tri-party coupling: Customer Request + Fleet Unit + Certified Operator</p>
          </div>
        </div>

        <form onSubmit={handleDispatch} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Step 1: Select Booking */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                1. Select Pending Booking <span className="text-rose-500">*</span>
              </label>
              <select
                value={selectedBookingId}
                onChange={(e) => setSelectedBookingId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 text-xs px-3 py-2.5 bg-white text-slate-700 focus:outline-none focus:border-blue-600"
              >
                <option value="">-- Choose Pending Request ({pendingBookings.length}) --</option>
                {pendingBookings.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.trackingCode} - {b.equipmentCategory} ({b.customerName})
                  </option>
                ))}
              </select>
              {activeBooking && (
                <div className="p-2.5 rounded bg-blue-50/70 border border-blue-200/60 text-[11px] text-blue-900 space-y-0.5">
                  <p className="font-semibold">Site: {activeBooking.siteAddress}</p>
                  <p>Duration: {activeBooking.durationDays} Days • Category: {activeBooking.equipmentCategory}</p>
                </div>
              )}
            </div>

            {/* Step 2: Select Equipment */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                2. Select Available Equipment <span className="text-rose-500">*</span>
              </label>
              <select
                value={selectedEquipmentId}
                onChange={(e) => setSelectedEquipmentId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 text-xs px-3 py-2.5 bg-white text-slate-700 focus:outline-none focus:border-blue-600"
              >
                <option value="">-- Choose Available Asset ({availableEquipment.length}) --</option>
                {availableEquipment.map((eq) => (
                  <option key={eq.id} value={eq.id}>
                    {eq.serialNumber} - {eq.name} ({eq.category})
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-400">Selecting will update asset status to DEPLOYED.</p>
            </div>

            {/* Step 3: Select Operator */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                3. Select Certified Operator <span className="text-rose-500">*</span>
              </label>
              <select
                value={selectedOperatorId}
                onChange={(e) => setSelectedOperatorId(e.target.value)}
                className="w-full rounded-lg border border-slate-300 text-xs px-3 py-2.5 bg-white text-slate-700 focus:outline-none focus:border-blue-600"
              >
                <option value="">-- Choose Available Operator ({availableOperators.length}) --</option>
                {availableOperators.map((op) => (
                  <option key={op.id} value={op.id}>
                    {op.fullName} ({op.licenseCertNo}, {op.experienceYears}y exp)
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-400">Selecting will set operator to ON_DUTY.</p>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              icon={Send}
              loading={submittingDispatch}
              disabled={!selectedBookingId || !selectedEquipmentId || !selectedOperatorId}
            >
              Confirm Dispatch &amp; Lock Assets
            </Button>
          </div>
        </form>
      </div>

      {/* Assignments History & Active Filter */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('ACTIVE')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'ACTIVE'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              Active In-Field Trips ({activeAssignments.length})
            </button>
            <button
              onClick={() => setViewMode('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'ALL'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              All Assignment Records ({allAssignments.length})
            </button>
          </div>
        </div>

        <Table
          columns={columns}
          data={viewMode === 'ACTIVE' ? activeAssignments : allAssignments}
          emptyTitle="No field assignments found"
          emptyDescription={
            viewMode === 'ACTIVE'
              ? 'No field operations are currently active.'
              : 'Historical assignments will be recorded here.'
          }
        />
      </div>
    </div>
  );
}
