import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import Table from '../../components/common/Table';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Textarea from '../../components/common/Textarea';
import Modal from '../../components/common/Modal';
import { useToast } from '../../context/ToastContext';
import { CalendarCheck, Search, Clock, ArrowRight, Eye, RefreshCw, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BookingPipelinePage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatusTab, setSelectedStatusTab] = useState('ALL');
  const [search, setSearch] = useState('');

  // Status Update Modal
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [statusRemarks, setStatusRemarks] = useState('');
  const [submittingStatus, setSubmittingStatus] = useState(false);

  // Timeline View Modal
  const [timelineModalOpen, setTimelineModalOpen] = useState(false);
  const [timelineEvents, setTimelineEvents] = useState([]);
  const [loadingTimeline, setLoadingTimeline] = useState(false);

  const { success, error } = useToast();
  const navigate = useNavigate();

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/bookings');
      setBookings(res.data || []);
    } catch (err) {
      error('Failed to load customer rental bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const openStatusModal = (booking) => {
    setSelectedBooking(booking);
    setNewStatus(booking.status);
    setStatusRemarks('');
    setStatusModalOpen(true);
  };

  const handleStatusSubmit = async (e) => {
    e.preventDefault();
    if (!selectedBooking) return;
    setSubmittingStatus(true);
    try {
      await api.patch(`/admin/bookings/${selectedBooking.id}/status`, {
        status: newStatus,
        remarks: statusRemarks,
      });
      success(`Booking status updated to ${newStatus} with automated tracking event!`);
      setStatusModalOpen(false);
      fetchBookings();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to update booking status.');
    } finally {
      setSubmittingStatus(false);
    }
  };

  const openTimelineModal = async (booking) => {
    setSelectedBooking(booking);
    setTimelineModalOpen(true);
    setLoadingTimeline(true);
    try {
      const res = await api.get(`/admin/bookings/${booking.id}/timeline`);
      setTimelineEvents(res.data || []);
    } catch (err) {
      error('Failed to load tracking timeline.');
    } finally {
      setLoadingTimeline(false);
    }
  };

  const statusTabs = ['ALL', 'PENDING', 'ASSIGNED', 'IN_TRANSIT', 'ACTIVE', 'COMPLETED'];

  const filteredBookings = bookings.filter((b) => {
    const matchTab = selectedStatusTab === 'ALL' || b.status === selectedStatusTab;
    const matchSearch =
      (b.trackingCode || '').toLowerCase().includes(search.toLowerCase()) ||
      (b.customerName || '').toLowerCase().includes(search.toLowerCase()) ||
      (b.siteAddress || '').toLowerCase().includes(search.toLowerCase()) ||
      (b.equipmentCategory || '').toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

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
      header: 'Customer Details',
      key: 'customerName',
      render: (name, row) => (
        <div>
          <p className="font-semibold text-slate-900">{name}</p>
          <p className="text-xs text-slate-500">{row.customerEmail}</p>
        </div>
      ),
    },
    {
      header: 'Equipment Required',
      key: 'equipmentCategory',
      render: (cat, row) => (
        <div>
          <span className="font-medium text-slate-800 text-xs">{cat}</span>
          <p className="text-[11px] text-slate-400">{row.durationDays} Days Duration</p>
        </div>
      ),
    },
    {
      header: 'Deployment Site',
      key: 'siteAddress',
      render: (addr, row) => (
        <div className="max-w-xs">
          <p className="text-xs text-slate-700 truncate">{addr}</p>
          {row.cargoOrProjectNotes && (
            <p className="text-[11px] text-slate-400 truncate mt-0.5">{row.cargoOrProjectNotes}</p>
          )}
        </div>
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
          <Button
            variant="outline"
            size="sm"
            icon={Eye}
            onClick={() => openTimelineModal(row)}
            title="View Tracking Timeline"
          >
            Timeline
          </Button>

          {row.status === 'PENDING' ? (
            <Button
              variant="primary"
              size="sm"
              icon={Send}
              onClick={() => navigate('/admin/dispatch')}
              title="Dispatch Equipment & Operator"
            >
              Dispatch
            </Button>
          ) : (
            <Button
              variant="secondary"
              size="sm"
              icon={Clock}
              onClick={() => openStatusModal(row)}
              title="Update Progress Status"
            >
              Update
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
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Customer Booking Pipeline</h2>
          <p className="text-xs text-slate-500 mt-0.5">Track inbound rental orders, dispatch status, and automated milestone tracking</p>
        </div>
        <Button variant="outline" size="sm" icon={RefreshCw} onClick={fetchBookings} loading={loading}>
          Refresh
        </Button>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto p-1 bg-slate-100 rounded-lg">
          {statusTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedStatusTab(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all whitespace-nowrap ${
                selectedStatusTab === tab
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab === 'ALL' ? 'All Bookings' : tab.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="w-full sm:w-72">
          <Input
            placeholder="Search code, customer, site..."
            icon={Search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <Table
        columns={columns}
        data={filteredBookings}
        emptyTitle="No bookings found"
        emptyDescription="There are currently no customer booking requests matching your selected filter."
      />

      {/* Update Progress Status Modal */}
      <Modal
        isOpen={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        title={`Update Status: ${selectedBooking?.trackingCode}`}
        subtitle="Transitioning status will record an immutable TrackingEvent with your remarks."
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setStatusModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" loading={submittingStatus} onClick={handleStatusSubmit}>
              Apply &amp; Append Tracking Event
            </Button>
          </>
        }
      >
        <form onSubmit={handleStatusSubmit} className="space-y-4">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
            <p><span className="font-semibold text-slate-700">Customer:</span> {selectedBooking?.customerName}</p>
            <p><span className="font-semibold text-slate-700">Category:</span> {selectedBooking?.equipmentCategory}</p>
            <p><span className="font-semibold text-slate-700">Site:</span> {selectedBooking?.siteAddress}</p>
          </div>

          <Select
            label="New Progress Status"
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            options={[
              { value: 'PENDING', label: 'PENDING (Awaiting dispatch)' },
              { value: 'ASSIGNED', label: 'ASSIGNED (Equipment and operator assigned)' },
              { value: 'IN_TRANSIT', label: 'IN_TRANSIT (En route to deployment site)' },
              { value: 'ACTIVE', label: 'ACTIVE (Operating on customer site)' },
              { value: 'COMPLETED', label: 'COMPLETED (Rental concluded)' },
            ]}
          />

          <Textarea
            label="Milestone Remarks / Operational Notes"
            placeholder="e.g., Convoy departed central depot. Estimated site arrival 14:00."
            value={statusRemarks}
            onChange={(e) => setStatusRemarks(e.target.value)}
            rows={3}
          />
        </form>
      </Modal>

      {/* Timeline Modal */}
      <Modal
        isOpen={timelineModalOpen}
        onClose={() => setTimelineModalOpen(false)}
        title={`Deployment Timeline: ${selectedBooking?.trackingCode}`}
        subtitle={`Tracking audit history for ${selectedBooking?.customerName} (${selectedBooking?.equipmentCategory})`}
        maxWidth="max-w-2xl"
        footer={
          <Button variant="secondary" size="sm" onClick={() => setTimelineModalOpen(false)}>
            Close
          </Button>
        }
      >
        {loadingTimeline ? (
          <div className="py-12 text-center text-xs text-slate-500">
            Loading timeline events...
          </div>
        ) : timelineEvents.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500">
            No tracking events recorded yet.
          </div>
        ) : (
          <div className="flow-root py-2">
            <ul className="-mb-8">
              {timelineEvents.map((evt, idx) => (
                <li key={evt.id || idx}>
                  <div className="relative pb-8">
                    {idx !== timelineEvents.length - 1 ? (
                      <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-200" aria-hidden="true" />
                    ) : null}
                    <div className="relative flex space-x-3 items-start">
                      <div>
                        <span className="h-8 w-8 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center ring-8 ring-white text-blue-700 font-bold text-xs">
                          {idx + 1}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <StatusBadge status={evt.statusLabel} size="xs" />
                          </div>
                          <p className="text-xs text-slate-700 mt-1 font-medium">{evt.remarks}</p>
                        </div>
                        <div className="text-right text-[11px] whitespace-nowrap text-slate-400">
                          {new Date(evt.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </div>
  );
}
