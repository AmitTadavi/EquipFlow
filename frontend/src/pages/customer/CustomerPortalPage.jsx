import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import Table from '../../components/common/Table';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Textarea from '../../components/common/Textarea';
import Modal from '../../components/common/Modal';
import StatCard from '../../components/common/StatCard';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { BookmarkCheck, Plus, Navigation, Calendar, MapPin, Clock, Eye, CheckCircle2, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CustomerPortalPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // New Booking Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    equipmentCategory: 'Excavator',
    siteAddress: '',
    durationDays: 7,
    cargoOrProjectNotes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [createdBooking, setCreatedBooking] = useState(null);

  // Timeline View Modal
  const [timelineModalOpen, setTimelineModalOpen] = useState(false);
  const [activeTrackingCode, setActiveTrackingCode] = useState('');
  const [timelineEvents, setTimelineEvents] = useState([]);
  const [loadingTimeline, setLoadingTimeline] = useState(false);

  const { success, error } = useToast();
  const navigate = useNavigate();

  const loadCustomerData = async () => {
    setLoading(true);
    try {
      const [bookRes, statsRes] = await Promise.all([
        api.get('/customer/bookings'),
        api.get('/customer/dashboard'),
      ]);
      setBookings(bookRes.data || []);
      setStats(statsRes.data || {});
    } catch (err) {
      error('Failed to load your booking portfolio.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomerData();
  }, []);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!formData.siteAddress.trim()) {
      error('Site address is required.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/customer/bookings', formData);
      setCreatedBooking(res.data);
      success(`Booking confirmed! Your live tracking code is ${res.data.trackingCode}.`);
      setFormData({
        equipmentCategory: 'Excavator',
        siteAddress: '',
        durationDays: 7,
        cargoOrProjectNotes: '',
      });
      loadCustomerData();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to submit rental request.');
    } finally {
      setSubmitting(false);
    }
  };

  const openTimeline = async (booking) => {
    setActiveTrackingCode(booking.trackingCode);
    setTimelineModalOpen(true);
    setLoadingTimeline(true);
    try {
      const res = await api.get(`/customer/bookings/${booking.id}/timeline`);
      setTimelineEvents(res.data || []);
    } catch (err) {
      error('Could not load tracking timeline.');
    } finally {
      setLoadingTimeline(false);
    }
  };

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
      header: 'Equipment Required',
      key: 'equipmentCategory',
      render: (cat) => <span className="font-semibold text-slate-900 text-xs">{cat}</span>,
    },
    {
      header: 'Deployment Site',
      key: 'siteAddress',
      render: (addr, row) => (
        <div className="max-w-xs">
          <p className="text-xs text-slate-800 truncate">{addr}</p>
          {row.cargoOrProjectNotes && (
            <p className="text-[11px] text-slate-400 truncate mt-0.5">{row.cargoOrProjectNotes}</p>
          )}
        </div>
      ),
    },
    {
      header: 'Duration',
      key: 'durationDays',
      render: (days) => <span className="text-xs text-slate-600 font-medium">{days} Days</span>,
    },
    {
      header: 'Submitted Date',
      key: 'createdAt',
      render: (dt) => (
        <span className="text-xs text-slate-500">
          {dt ? new Date(dt).toLocaleDateString() : '—'}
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
        <Button
          variant="outline"
          size="sm"
          icon={Navigation}
          onClick={() => openTimeline(row)}
        >
          Track
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Customer Rental Portal</h2>
          <p className="text-xs text-slate-500 mt-0.5">Welcome, {user?.fullName}. Request industrial machinery and track certified dispatches.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" icon={RefreshCw} onClick={loadCustomerData} loading={loading}>
            Refresh
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={Plus}
            onClick={() => {
              setCreatedBooking(null);
              setIsModalOpen(true);
            }}
          >
            Book New Equipment
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard
          title="Total Rental Requests"
          value={stats?.totalBookings ?? 0}
          subtitle="All submitted orders"
          icon={BookmarkCheck}
          color="blue"
        />
        <StatCard
          title="Pending Dispatch"
          value={stats?.pendingBookings ?? 0}
          subtitle="Awaiting depot dispatch"
          icon={Clock}
          color="amber"
        />
        <StatCard
          title="Active Deployments"
          value={stats?.activeRentals ?? 0}
          subtitle="Operating on field sites"
          icon={Navigation}
          color="indigo"
        />
        <StatCard
          title="Completed Rentals"
          value={stats?.completedRentals ?? 0}
          subtitle="Concluded projects"
          icon={CheckCircle2}
          color="emerald"
        />
      </div>

      {/* Bookings Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">Your Equipment Rental Bookings</h3>
        </div>
        <Table
          columns={columns}
          data={bookings}
          emptyTitle="No bookings placed yet"
          emptyDescription="Click 'Book New Equipment' to initiate your first enterprise equipment rental request."
        />
      </div>

      {/* Book New Equipment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setCreatedBooking(null);
        }}
        title={createdBooking ? 'Rental Request Received!' : 'Book Industrial Equipment'}
        subtitle={
          createdBooking
            ? 'Your tracking reference has been created.'
            : 'Fill in project site location, required machinery category, and duration.'
        }
        footer={
          createdBooking ? (
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setIsModalOpen(false);
                setCreatedBooking(null);
              }}
            >
              Done
            </Button>
          ) : (
            <>
              <Button variant="secondary" size="sm" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" loading={submitting} onClick={handleBookingSubmit}>
                Confirm Rental Order
              </Button>
            </>
          )
        }
      >
        {createdBooking ? (
          <div className="py-4 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">Request Successfully Dispatched to Depot</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Your equipment request has been queued for certified operator pairing.
            </p>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl inline-block">
              <span className="text-[11px] font-semibold text-blue-700 uppercase tracking-wider block">Your Tracking Code</span>
              <span className="font-mono text-xl font-black text-blue-900">{createdBooking.trackingCode}</span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleBookingSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Equipment Category"
                value={formData.equipmentCategory}
                onChange={(e) => setFormData({ ...formData, equipmentCategory: e.target.value })}
                options={[
                  'Excavator',
                  'Generator',
                  'Medical Scanner',
                  'AV Rig',
                  'Wheel Loader',
                  'Scissor Lift',
                  'Crane',
                ]}
                required
              />
              <Input
                label="Rental Duration (Days)"
                type="number"
                min="1"
                value={formData.durationDays}
                onChange={(e) => setFormData({ ...formData, durationDays: parseInt(e.target.value) || 1 })}
                required
              />
            </div>

            <Input
              label="Project / Field Site Address"
              placeholder="e.g. 780 Industrial Expressway, Gate 4"
              value={formData.siteAddress}
              onChange={(e) => setFormData({ ...formData, siteAddress: e.target.value })}
              required
            />

            <Textarea
              label="Cargo / Project Notes &amp; Special Requirements"
              placeholder="e.g., Heavy foundation dig; requires 20-ton capacity with certified bucket operator."
              value={formData.cargoOrProjectNotes}
              onChange={(e) => setFormData({ ...formData, cargoOrProjectNotes: e.target.value })}
              rows={3}
            />
          </form>
        )}
      </Modal>

      {/* One-Click Tracking Modal */}
      <Modal
        isOpen={timelineModalOpen}
        onClose={() => setTimelineModalOpen(false)}
        title={`Live Tracking: ${activeTrackingCode}`}
        subtitle="Chronological audit history of milestones and field dispatch"
        maxWidth="max-w-2xl"
        footer={
          <Button variant="secondary" size="sm" onClick={() => setTimelineModalOpen(false)}>
            Close
          </Button>
        }
      >
        {loadingTimeline ? (
          <div className="py-12 text-center text-xs text-slate-500">Loading timeline events...</div>
        ) : timelineEvents.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500">No events logged yet.</div>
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
                          <p className="text-xs text-slate-800 mt-1 font-medium leading-relaxed">
                            {evt.remarks}
                          </p>
                        </div>
                        <div className="text-right text-[11px] whitespace-nowrap text-slate-400 font-mono">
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
