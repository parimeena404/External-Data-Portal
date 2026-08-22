import React, { useState } from 'react';
import { ENVIRONMENTAL_DATA } from '../data/demoData';
import {
  Globe, Wind, Flame, Trees, Droplets, Factory, Users,
  CheckCircle2, AlertCircle, BarChart3, TrendingUp, Download, Eye
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

export default function EnvironmentalIntelligencePage() {
  const [selectedSource, setSelectedSource] = useState('all');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Environmental Intelligence Grid</h1>
          <p className="page-subtitle">
            Ecosystem-wide indicators synthesizing live sensor feeds, CPCB AQI nodes, Census data, and municipal waste registries.
          </p>
        </div>

        <div className="page-header-actions">
          <button className="btn btn-sm btn-outline flex items-center gap-1">
            <Download size={14} />
            <span>Download Full Intelligence Dossier</span>
          </button>
        </div>
      </div>

      {/* Trust & Provenance Legend Bar */}
      <div className="card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--navy-900)' }}>
          Data Provenance & Source Trust Framework:
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <span className="badge badge-success">✓ Verified Govt. Data</span>
          <span className="badge badge-info">✓ Partner Calibrated</span>
          <span className="badge badge-neutral">Open Data Registry</span>
          <span className="badge badge-navy">Live IoT Telemetry</span>
        </div>
      </div>

      {/* City AQI Summary Cards */}
      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>
          Real-time Air Quality Index (AQI) Across Major Metropolitan Hubs
        </h3>
        <div className="kpi-grid">
          {ENVIRONMENTAL_DATA.aqi.map(item => (
            <div key={item.city} className={`kpi-card ${item.value > 150 ? 'kpi-red' : item.value > 90 ? 'kpi-orange' : 'kpi-green'}`}>
              <div className="flex justify-between items-center">
                <span className="kpi-label">{item.city}</span>
                <span className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>Live CPCB Node</span>
              </div>
              <div className="kpi-value">{item.value} <span style={{ fontSize: '1rem', fontWeight: 500 }}>AQI</span></div>
              <div className={`kpi-change ${item.trend === 'improving' ? 'positive' : 'negative'}`}>
                <span>{item.category} • Trend: {item.trend}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carbon Curve & Recycling Velocity */}
      <div className="content-grid content-grid-2">
        {/* Monthly Carbon Avoided */}
        <div className="card" style={{ padding: '24px' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>CO₂ Emissions vs Avoided Abatement (Tons)</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Verified carbon displacement through circular processing</p>
            </div>
            <span className="badge badge-success">Verified Carbon Registry</span>
          </div>

          <div style={{ width: '100%', height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ENVIRONMENTAL_DATA.co2Monthly}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="emissions" name="Gross Emissions" stroke="#dd6b20" fill="#feebc8" />
                <Area type="monotone" dataKey="avoided" name="CO₂ Avoided / Sequestered" stroke="#1a9a5a" fill="#c3ecd5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recycling Rate Trajectory */}
        <div className="card" style={{ padding: '24px' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '16px' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>National Waste Diversion Rate (%)</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Percentage of waste diverted away from sanitary landfills</p>
            </div>
            <span className="badge badge-info">Target: 75%</span>
          </div>

          <div style={{ width: '100%', height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ENVIRONMENTAL_DATA.recyclingRates}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} />
                <YAxis domain={[40, 80]} stroke="var(--text-secondary)" fontSize={12} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="rate" name="Diversion Rate %" stroke="#2b6cb0" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Environmental Quality Matrix */}
      <div className="card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>
          Consolidated Ecosystem Indicator Matrix
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '16px', background: 'var(--navy-50)', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>CENSUS POPULATION COVERED</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--navy-900)', marginTop: '4px' }}>3.2 Million</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--green-700)', marginTop: '2px' }}>Across 85 Municipal Wards</div>
          </div>

          <div style={{ padding: '16px', background: 'var(--green-50)', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>GROUNDWATER QUALITY INDEX</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--green-800)', marginTop: '4px' }}>78.4 / 100</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--green-700)', marginTop: '2px' }}>Potable with basic filtration</div>
          </div>

          <div style={{ padding: '16px', background: 'var(--blue-50)', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>URBAN FOREST CANOPY</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--blue-800)', marginTop: '4px' }}>18.2%</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--blue-700)', marginTop: '2px' }}>+1.4% year-over-year growth</div>
          </div>

          <div style={{ padding: '16px', background: 'var(--orange-50)', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>ACTIVE SENSOR ENDPOINTS</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--orange-800)', marginTop: '4px' }}>420 Nodes</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--orange-700)', marginTop: '2px' }}>99.8% Uptime telemetry</div>
          </div>
        </div>
      </div>
    </div>
  );
}
