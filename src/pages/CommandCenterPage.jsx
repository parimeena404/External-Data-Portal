import React from 'react';
import {
  Shield, Activity, Globe, Users, CheckCircle2, AlertTriangle,
  Flame, Trash2, Zap, ArrowUpRight, BarChart3, Radio
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

export default function CommandCenterPage() {
  const nationalActivity = [
    { time: '00:00', reports: 42, resolved: 38 },
    { time: '04:00', reports: 28, resolved: 32 },
    { time: '08:00', reports: 184, resolved: 142 },
    { time: '12:00', reports: 340, resolved: 310 },
    { time: '16:00', reports: 420, resolved: 395 },
    { time: '20:00', reports: 260, resolved: 280 },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <div className="badge badge-danger" style={{ marginBottom: '6px' }}>NATIONAL SITUATION ROOM</div>
          <h1 className="page-title">National Authority Command Center</h1>
          <p className="page-subtitle">
            Pan-India oversight of all municipal corporations, state pollution control boards, and private waste processors.
          </p>
        </div>

        <div className="page-header-actions">
          <span className="badge badge-success flex items-center gap-1" style={{ padding: '6px 12px' }}>
            <Radio size={14} className="animate-pulse" />
            <span>Telemetry Grid: ALL 28 STATES ONLINE</span>
          </span>
        </div>
      </div>

      {/* National Overview KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card kpi-navy">
          <span className="kpi-label">Registered Organizations</span>
          <div className="kpi-value">1,480</div>
          <div className="kpi-change positive">1,392 Verified Entities</div>
        </div>

        <div className="kpi-card kpi-blue">
          <span className="kpi-label">Active National Tasks</span>
          <div className="kpi-value">340</div>
          <div className="kpi-change positive">94.2% on-track SLA</div>
        </div>

        <div className="kpi-card kpi-orange">
          <span className="kpi-label">Live Complaints Triage</span>
          <div className="kpi-value">128</div>
          <div className="kpi-change negative">14 Escalated to Collectors</div>
        </div>

        <div className="kpi-card kpi-green">
          <span className="kpi-label">National Waste Processed</span>
          <div className="kpi-value">14.2M kg</div>
          <div className="kpi-change positive">7,140 Tonnes CO₂ Avoided</div>
        </div>
      </div>

      {/* Real-time National Triage Stream */}
      <div className="content-grid content-grid-23">
        <div className="card" style={{ padding: '24px' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>24-Hour Pan-India Incident Velocity</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Incoming citizen grievance telemetry vs field units closure</p>
            </div>
            <span className="badge badge-navy">Live Aggregation</span>
          </div>

          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={nationalActivity}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
                <XAxis dataKey="time" stroke="var(--text-secondary)" fontSize={12} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="reports" name="Incoming Citizen Reports" stroke="#dd6b20" fill="#feebc8" />
                <Area type="monotone" dataKey="resolved" name="Verified Actions Executed" stroke="#1a9a5a" fill="#c3ecd5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Critical National Hotspots Watchlist */}
        <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Critical Hotspots Watchlist</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ padding: '12px', background: 'var(--red-50)', border: '1px solid var(--red-200)', borderRadius: '8px' }}>
              <div className="flex justify-between items-center">
                <strong style={{ fontSize: '0.85rem', color: 'var(--red-900)' }}>Pithampur Industrial Open Burning</strong>
                <span className="badge badge-danger">CRITICAL</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--red-800)', marginTop: '4px' }}>
                PM2.5 spike +340%. MP Pollution Control Board & Fire Department dispatched.
              </p>
            </div>

            <div style={{ padding: '12px', background: 'var(--orange-50)', border: '1px solid var(--orange-200)', borderRadius: '8px' }}>
              <div className="flex justify-between items-center">
                <strong style={{ fontSize: '0.85rem', color: 'var(--orange-900)' }}>Indore Sarafa Plastic Accumulation</strong>
                <span className="badge badge-warning">HIGH SURGE</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--orange-800)', marginTop: '4px' }}>
                Festival night market overflow. 3 compactor trucks rerouted from Zone 8.
              </p>
            </div>

            <div style={{ padding: '12px', background: 'var(--blue-50)', border: '1px solid var(--blue-200)', borderRadius: '8px' }}>
              <div className="flex justify-between items-center">
                <strong style={{ fontSize: '0.85rem', color: 'var(--blue-900)' }}>Bhopal Upper Lake Telemetry Warning</strong>
                <span className="badge badge-info">MONITORING</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--blue-800)', marginTop: '4px' }}>
                Dissolved oxygen dip detected at Ward 3 outlet. Aeration units triggered.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
