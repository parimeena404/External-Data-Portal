import React, { useState } from 'react';
import { WASTE_OPERATIONS } from '../data/demoData';
import {
  Trash2, Recycle, Truck, Factory, BarChart3, TrendingUp,
  MapPin, CheckCircle2, AlertCircle, ArrowUpRight, ShieldCheck,
  Calendar, Layers, Download, Sparkles
} from 'lucide-react';
import {
  BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

export default function WasteOperationsPage() {
  const [activeTab, setActiveTab] = useState('overview'); // overview, routes, processing, proof

  const routes = [
    { id: 'RT-401', zone: 'Zone 4 - Old City Central', vehicle: 'MP-09-GC-4482', driver: 'Rajendra Singh', status: 'In Route', progress: 78, collected: '4,200 kg' },
    { id: 'RT-402', zone: 'Zone 2 - Industrial Corridor', vehicle: 'MP-09-GC-9912', driver: 'Mohan Sharma', status: 'In Route', progress: 62, collected: '3,800 kg' },
    { id: 'RT-403', zone: 'Zone 8 - Vijay Nagar Scheme', vehicle: 'MP-09-GC-1120', driver: 'Anil Rathore', status: 'Completed', progress: 100, collected: '5,100 kg' },
    { id: 'RT-404', zone: 'Zone 1 - Rajwada Heritage Area', vehicle: 'MP-09-GC-7741', driver: 'Vikram Verma', status: 'Dispatched', progress: 24, collected: '1,400 kg' },
  ];

  const COLORS = ['#1a9a5a', '#3182ce', '#63b3ed', '#f6ad55', '#dd6b20', '#e53e3e', '#718096', '#243b53'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Waste & Recycling Operations</h1>
          <p className="page-subtitle">
            Material recovery facilities, vehicle logistics tracking, and verified circular mass balances.
          </p>
        </div>

        <div className="page-header-actions">
          <button className="btn btn-sm btn-outline flex items-center gap-1">
            <Download size={14} />
            <span>Export Mass Balance (PDF)</span>
          </button>
          <button className="btn btn-sm btn-primary flex items-center gap-1">
            <Truck size={14} />
            <span>Dispatch Route</span>
          </button>
        </div>
      </div>

      {/* Mass Balance Summary KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card kpi-navy">
          <span className="kpi-label">Total Material Collected</span>
          <div className="kpi-value">842,000 kg</div>
          <div className="kpi-change positive">28,420 total trips</div>
        </div>

        <div className="kpi-card kpi-green">
          <span className="kpi-label">Recycled / Upcycled</span>
          <div className="kpi-value">548,200 kg</div>
          <div className="kpi-change positive">65.1% Recovery Rate</div>
        </div>

        <div className="kpi-card kpi-blue">
          <span className="kpi-label">Reused / Composted</span>
          <div className="kpi-value">124,800 kg</div>
          <div className="kpi-change positive">14.8% Circular Flow</div>
        </div>

        <div className="kpi-card kpi-orange">
          <span className="kpi-label">Residual Landfilled</span>
          <div className="kpi-value">168,400 kg</div>
          <div className="kpi-change">20.1% Final Rejection</div>
        </div>

        <div className="kpi-card kpi-green">
          <span className="kpi-label">Net CO₂ Avoided</span>
          <div className="kpi-value">421.2 T</div>
          <div className="kpi-change positive">✓ Certified Carbon Ledger</div>
        </div>
      </div>

      {/* Operations Navigation Tabs */}
      <div className="tabs">
        <div className={`tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
          Operations Overview & Charts
        </div>
        <div className={`tab ${activeTab === 'routes' ? 'active' : ''}`} onClick={() => setActiveTab('routes')}>
          Collection Routes & Fleet ({routes.length})
        </div>
        <div className={`tab ${activeTab === 'processing' ? 'active' : ''}`} onClick={() => setActiveTab('processing')}>
          Sorting & Material Recovery Facilities (MRF)
        </div>
      </div>

      {/* Tab: Overview */}
      {activeTab === 'overview' && (
        <div className="content-grid content-grid-23">
          {/* Daily Collection vs Recovery Chart */}
          <div className="card" style={{ padding: '24px' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '20px' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Weekly Material Recovery Flow (kg)</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Collected vs Recycled vs Landfill Residual</p>
              </div>
            </div>

            <div style={{ width: '100%', height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={WASTE_OPERATIONS.dailyCollection}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
                  <XAxis dataKey="day" stroke="var(--text-secondary)" fontSize={12} />
                  <YAxis stroke="var(--text-secondary)" fontSize={12} />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="collected" name="Total Collected (kg)" stroke="#3182ce" fill="#bee3f8" />
                  <Area type="monotone" dataKey="recycled" name="Recycled (kg)" stroke="#1a9a5a" fill="#c3ecd5" />
                  <Area type="monotone" dataKey="disposed" name="Disposed (kg)" stroke="#dd6b20" fill="#feebc8" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Waste Composition Pie Chart */}
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Material Composition Breakdown</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Audit of incoming municipal streams</p>
            </div>

            <div style={{ width: '100%', height: '220px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={WASTE_OPERATIONS.wasteByType}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    dataKey="percentage"
                  >
                    {WASTE_OPERATIONS.wasteByType.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '12px', fontSize: '0.75rem' }}>
              {WASTE_OPERATIONS.wasteByType.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: COLORS[idx % COLORS.length] }} />
                    <span>{item.type}</span>
                  </span>
                  <strong>{item.percentage}% ({item.kg.toLocaleString()} kg)</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab: Fleet Routes */}
      {activeTab === 'routes' && (
        <div className="card">
          <div className="card-header">
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Live Collection Fleet & GPS Telemetry</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Real-time tracking of municipal compactor trucks and pickup units
              </p>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Route ID</th>
                  <th>Zone / Jurisdiction</th>
                  <th>Vehicle Number</th>
                  <th>Pilot / Driver</th>
                  <th>Collection Progress</th>
                  <th>Tonnage Loaded</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {routes.map(r => (
                  <tr key={r.id}>
                    <td><strong>{r.id}</strong></td>
                    <td>{r.zone}</td>
                    <td><span style={{ fontFamily: 'var(--font-mono)' }}>{r.vehicle}</span></td>
                    <td>{r.driver}</td>
                    <td style={{ width: '180px' }}>
                      <div className="flex items-center gap-2">
                        <div className="progress-bar" style={{ flex: 1 }}>
                          <div className={`progress-fill ${r.progress === 100 ? 'green' : 'navy'}`} style={{ width: `${r.progress}%` }} />
                        </div>
                        <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{r.progress}%</span>
                      </div>
                    </td>
                    <td><strong>{r.collected}</strong></td>
                    <td>
                      <span className={`badge badge-${r.status === 'Completed' ? 'success' : r.status === 'In Route' ? 'warning' : 'navy'}`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Processing & MRF */}
      {activeTab === 'processing' && (
        <div className="content-grid content-grid-3">
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ padding: '10px', background: 'var(--green-100)', color: 'var(--green-700)', borderRadius: '8px' }}>
                <Factory size={24} />
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Devguradia MRF Plant 1</h4>
                <span className="badge badge-success">Operating at 92% Capacity</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Primary dry waste segregation and optical sorting facility processing plastic, paper, and metal streams.
            </p>
            <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div className="flex justify-between"><span>Throughput:</span> <strong>350 Tons / Day</strong></div>
              <div className="flex justify-between"><span>Purity Rate:</span> <strong>96.4%</strong></div>
              <div className="flex justify-between"><span>Baled Material Out:</span> <strong>280 Tons</strong></div>
            </div>
          </div>

          <div className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ padding: '10px', background: 'var(--blue-100)', color: 'var(--blue-700)', borderRadius: '8px' }}>
                <Recycle size={24} />
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Bio-CNG & Composting Plant</h4>
                <span className="badge badge-success">Full Operations</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Wet organic waste biomethanation facility generating clean fuel for municipal bus transit and organic manure.
            </p>
            <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div className="flex justify-between"><span>Wet Waste Fed:</span> <strong>500 Tons / Day</strong></div>
              <div className="flex justify-between"><span>Bio-CNG Produced:</span> <strong>17,500 kg / Day</strong></div>
              <div className="flex justify-between"><span>Organic Fertilizer:</span> <strong>100 Tons / Day</strong></div>
            </div>
          </div>

          <div className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ padding: '10px', background: 'var(--orange-100)', color: 'var(--orange-700)', borderRadius: '8px' }}>
                <Trash2 size={24} />
              </div>
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>E-Waste Recycling Hub</h4>
                <span className="badge badge-info">Partner Facility (ECO Recycle)</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Certified scientific dismantling of electronic appliances, printed circuit boards, and battery recycling.
            </p>
            <div style={{ fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div className="flex justify-between"><span>E-Waste Disassembled:</span> <strong>42 Tons / Mo</strong></div>
              <div className="flex justify-between"><span>Precious Metals:</span> <strong>99.1% Recovery</strong></div>
              <div className="flex justify-between"><span>Hazardous Slag:</span> <strong>Safely Stabilized</strong></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
