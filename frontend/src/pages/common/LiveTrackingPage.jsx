import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../api/client';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import EmptyState from '../../components/common/EmptyState';
import { Search, Navigation, MapPin, Calendar, FileText, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export default function LiveTrackingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCode = searchParams.get('code') || '';
  const [trackingCode, setTrackingCode] = useState(initialCode);
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const sampleCodes = ['EQ-849201', 'EQ-312940', 'EQ-920411'];

  const handleSearch = async (codeToSearch) => {
    const code = (codeToSearch || trackingCode).trim().toUpperCase();
    if (!code) return;

    setLoading(true);
    setErrorMsg('');
    try {
      const res = await api.get(`/tracking/${code}`);
      setTrackingData(res.data);
      setSearchParams({ code });
    } catch (err) {
      setTrackingData(null);
      setErrorMsg(err.response?.data?.message || `No active deployment found matching tracking code '${code}'.`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialCode) {
      handleSearch(initialCode);
    }
  }, [initialCode]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">Live Deployment Tracking</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Real-time visibility into equipment dispatch, transit progress, on-site operations, and milestone logs
        </p>
      </div>

      {/* Hero Search Box */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs max-w-3xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="space-y-3"
        >
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="Enter tracking code (e.g. EQ-849201)..."
                icon={Search}
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value.toUpperCase())}
                className="font-mono text-sm"
              />
            </div>
            <Button type="submit" variant="primary" loading={loading} icon={Navigation}>
              Track Assets
            </Button>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
            <span className="font-semibold text-slate-600">Sample Tracking Codes:</span>
            {sampleCodes.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setTrackingCode(code);
                  handleSearch(code);
                }}
                className="font-mono font-medium text-blue-600 hover:text-blue-800 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 transition-colors"
              >
                {code}
              </button>
            ))}
          </div>
        </form>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium flex items-center gap-2 max-w-3xl">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Tracking Result View */}
      {trackingData && (
        <div className="space-y-6 max-w-3xl">
          {/* Status Overview Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Tracking Reference</span>
                <h3 className="text-2xl font-mono font-bold text-slate-900 tracking-tight">{trackingData.trackingCode}</h3>
              </div>
              <div>
                <StatusBadge status={trackingData.status} size="md" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-500 uppercase tracking-wider text-[10px]">Site Address</p>
                  <p className="text-slate-800 font-medium mt-0.5 leading-relaxed">{trackingData.siteAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Calendar className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-500 uppercase tracking-wider text-[10px]">Asset Category &amp; Duration</p>
                  <p className="text-slate-800 font-medium mt-0.5">{trackingData.equipmentCategory} • {trackingData.durationDays} Days</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FileText className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-500 uppercase tracking-wider text-[10px]">Cargo / Project Notes</p>
                  <p className="text-slate-800 font-medium mt-0.5">{trackingData.cargoOrProjectNotes || 'Standard operations'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
            <h4 className="text-sm font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              <span>Chronological Deployment Timeline</span>
            </h4>

            {trackingData.timeline && trackingData.timeline.length > 0 ? (
              <div className="flow-root">
                <ul className="-mb-8">
                  {trackingData.timeline.map((evt, idx) => (
                    <li key={evt.id || idx}>
                      <div className="relative pb-8">
                        {idx !== trackingData.timeline.length - 1 ? (
                          <span
                            className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-200"
                            aria-hidden="true"
                          />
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
                              <p className="text-xs text-slate-800 mt-1.5 font-medium leading-relaxed">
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
            ) : (
              <p className="text-xs text-slate-500 py-4 text-center">No timeline events logged yet.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
