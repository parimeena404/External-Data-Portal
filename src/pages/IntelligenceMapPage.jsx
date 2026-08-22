import React, { useState } from 'react';
import { MAP_LAYERS } from '../data/demoData';
import {
  Layers, MapPin, Eye, CheckCircle2, AlertTriangle, Wind,
  Flame, Trash2, Users, Building2, Shield, ZoomIn, ZoomOut
} from 'lucide-react';

export default function IntelligenceMapPage() {
  const [layers, setLayers] = useState(MAP_LAYERS);
  const [selectedZone, setSelectedZone] = useState({
    name: 'Zone 4 - Old City Central',
    ward: 'Wards 12-18',
    population: '284,000',
    aqi: 92,
    aqiCategory: 'Moderate',
    wasteGeneration: '48.2 Tons / Day',
    recyclingRate: '68.4%',
    complaints: 14,
    activeOrgs: 6,
    riskLevel: 'Moderate - High Waste Volume'
  });

  const toggleLayer = (id) => {
    setLayers(prev => prev.map(l => l.id === id ? { ...l, active: !l.active } : l));
  };

  const zonesList = [
    { name: 'Zone 4 - Old City Central', ward: 'Wards 12-18', aqi: 92, aqiCategory: 'Moderate', wasteGeneration: '48.2 T/Day', recyclingRate: '68.4%', complaints: 14, activeOrgs: 6, riskLevel: 'Moderate - High Waste Volume' },
    { name: 'Zone 2 - Industrial Corridor', ward: 'Wards 05-11', aqi: 148, aqiCategory: 'Poor', wasteGeneration: '72.0 T/Day', recyclingRate: '54.2%', complaints: 22, activeOrgs: 4, riskLevel: 'High Environmental Risk' },
    { name: 'Zone 8 - Vijay Nagar Hub', ward: 'Wards 54-62', aqi: 64, aqiCategory: 'Good', wasteGeneration: '34.5 T/Day', recyclingRate: '78.1%', complaints: 4, activeOrgs: 9, riskLevel: 'Low Risk' },
    { name: 'Zone 1 - Heritage Core', ward: 'Wards 01-04', aqi: 82, aqiCategory: 'Moderate', wasteGeneration: '26.8 T/Day', recyclingRate: '72.0%', complaints: 8, activeOrgs: 5, riskLevel: 'Low Risk' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Environmental Intelligence GIS Map</h1>
          <p className="page-subtitle">
            Multi-layer geospatial telemetry mapping air quality, waste accumulation, demographic pressure, and active response nodes.
          </p>
        </div>
      </div>

      {/* Layer Controls Bar */}
      <div className="card" style={{ padding: '16px 20px' }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--navy-900)', marginBottom: '10px' }}>
          Geospatial Telemetry Layers (Toggle to Activate/Deactivate):
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {layers.map(layer => (
            <button
              key={layer.id}
              onClick={() => toggleLayer(layer.id)}
              className={`filter-chip ${layer.active ? 'active' : ''}`}
            >
              <span>{layer.icon}</span>
              <span>{layer.label}</span>
              <span style={{ fontSize: '0.7rem', opacity: 0.7 }}>{layer.active ? 'ON' : 'OFF'}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Map + Zone Inspector */}
      <div className="content-grid content-grid-32">
        {/* Main Map Viewer */}
        <div className="card" style={{
          height: '560px',
          background: '#0a1929',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '12px'
        }}>
          {/* Simulated GIS map grid */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'radial-gradient(rgba(144, 205, 244, 0.15) 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }} />

          {/* Render zone boundaries / polygons */}
          {zonesList.map((z, idx) => (
            <div
              key={z.name}
              onClick={() => setSelectedZone(z)}
              style={{
                position: 'absolute',
                top: `${22 + (idx * 16)}%`,
                left: `${18 + (idx * 15)}%`,
                width: '140px',
                height: '100px',
                border: selectedZone?.name === z.name ? '2px solid var(--green-400)' : '1px dashed rgba(255,255,255,0.3)',
                background: selectedZone?.name === z.name ? 'rgba(26, 154, 90, 0.25)' : 'rgba(255,255,255,0.05)',
                borderRadius: '8px',
                padding: '8px',
                cursor: 'pointer',
                color: 'white',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.2s',
                boxShadow: selectedZone?.name === z.name ? '0 0 20px rgba(26, 154, 90, 0.4)' : 'none'
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 700 }}>{z.name.split(' - ')[0]}</div>
              <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.7)' }}>AQI: {z.aqi} • {z.wasteGeneration}</div>
              <span className={`badge badge-${z.aqi > 100 ? 'danger' : 'success'}`} style={{ fontSize: '0.65rem', width: 'fit-content' }}>
                {z.aqiCategory}
              </span>
            </div>
          ))}

          {/* Active Layers Floating Pill */}
          <div style={{
            position: 'absolute', top: '16px', left: '16px',
            background: 'rgba(10, 25, 41, 0.85)', backdropFilter: 'blur(6px)',
            padding: '8px 12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)',
            color: 'white', fontSize: '0.75rem'
          }}>
            <strong>Active Overlays:</strong> {layers.filter(l => l.active).map(l => l.label).join(', ') || 'Base Map'}
          </div>

          <div style={{
            position: 'absolute', bottom: '16px', right: '16px',
            display: 'flex', flexDirection: 'column', gap: '6px'
          }}>
            <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', padding: '6px' }}><ZoomIn size={16} /></button>
            <button className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', padding: '6px' }}><ZoomOut size={16} /></button>
          </div>
        </div>

        {/* Region / Zone Dossier Inspector */}
        <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <div className="badge badge-navy" style={{ marginBottom: '6px' }}>MUNICIPAL JURISDICTION DOSSIER</div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--navy-900)' }}>
              {selectedZone.name}
            </h3>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {selectedZone.ward} • Pop. {selectedZone.population} Citizens
            </div>
          </div>

          <div style={{ background: 'var(--navy-50)', padding: '16px', borderRadius: '8px', border: '1px solid var(--navy-100)' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>ZONE RISK CLASSIFICATION</div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-900)', marginTop: '2px' }}>
              ⚠️ {selectedZone.riskLevel}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div style={{ padding: '10px', background: 'white', border: '1px solid var(--border-light)', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>LIVE AQI</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: selectedZone.aqi > 100 ? 'var(--red-600)' : 'var(--green-700)' }}>
                {selectedZone.aqi} ({selectedZone.aqiCategory})
              </div>
            </div>

            <div style={{ padding: '10px', background: 'white', border: '1px solid var(--border-light)', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>DAILY WASTE</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--navy-900)' }}>
                {selectedZone.wasteGeneration}
              </div>
            </div>

            <div style={{ padding: '10px', background: 'white', border: '1px solid var(--border-light)', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>RECYCLING RATE</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--green-700)' }}>
                {selectedZone.recyclingRate}
              </div>
            </div>

            <div style={{ padding: '10px', background: 'white', border: '1px solid var(--border-light)', borderRadius: '6px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>PENDING COMPLAINTS</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--orange-600)' }}>
                {selectedZone.complaints} Active
              </div>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy-800)', marginBottom: '6px' }}>
              ASSIGNED DEPLOYMENT PARTNERS
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {selectedZone.activeOrgs} Authorized Stakeholders (Indore MC, ECO Recycle, CleanCity Logistics)
            </div>
          </div>

          <button className="btn btn-sm btn-primary w-full" style={{ marginTop: 'auto' }}>
            Dispatch Zone Inspection Task
          </button>
        </div>
      </div>
    </div>
  );
}
