import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Building2, CheckCircle2, MapPin, Mail, Phone, Globe,
  ShieldCheck, Award, Trees, Zap, Droplets, Share2, ArrowRight
} from 'lucide-react';

export default function PublicOrgProfilePage() {
  const { currentOrg } = useApp();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Public Profile Banner Header */}
      <div className="card" style={{ padding: '32px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <div style={{
            width: '80px', height: '80px', borderRadius: '16px',
            background: 'var(--navy-900)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2rem', flexShrink: 0
          }}>
            🏙️
          </div>

          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--navy-900)' }}>
                {currentOrg.name}
              </h1>
              <span className="badge badge-success flex items-center gap-1" style={{ padding: '4px 12px' }}>
                <CheckCircle2 size={12} />
                <span>Verified Authority</span>
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
              <span className="flex items-center gap-1"><MapPin size={14} /> {currentOrg.city}, {currentOrg.state}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Globe size={14} /> {currentOrg.website}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Mail size={14} /> {currentOrg.email}</span>
            </div>

            {/* Trust Badges Collection */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
              <span className="badge badge-verified">✓ Govt. Accredited</span>
              <span className="badge badge-success">✓ Data Verified</span>
              <span className="badge badge-navy">✓ Environmental Partner</span>
              <span className="badge badge-info">✓ Active Partner 2026</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-sm btn-outline flex items-center gap-1" onClick={() => alert('Shareable URL copied to clipboard: https://eco-smart.in/org/' + currentOrg.id)}>
              <Share2 size={14} />
              <span>Share Profile</span>
            </button>
            <a href="/partner-discovery" className="btn btn-sm btn-primary">
              Send Collaboration
            </a>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="kpi-grid">
        <div className="kpi-card kpi-navy">
          <span className="kpi-label">Performance Score</span>
          <div className="kpi-value">{currentOrg.performanceScore} / 100</div>
          <div className="kpi-change positive">⭐ 4.6 / 5.0 Citizen Rating</div>
        </div>

        <div className="kpi-card kpi-green">
          <span className="kpi-label">Material Recovered</span>
          <div className="kpi-value">842,000 kg</div>
          <div className="kpi-change positive">Across 85 Wards</div>
        </div>

        <div className="kpi-card kpi-blue">
          <span className="kpi-label">CO₂ Displaced</span>
          <div className="kpi-value">421.2 T</div>
          <div className="kpi-change positive">Certified Carbon Credit</div>
        </div>

        <div className="kpi-card kpi-orange">
          <span className="kpi-label">Tasks Executed</span>
          <div className="kpi-value">1,284</div>
          <div className="kpi-change positive">94.2% Resolution Velocity</div>
        </div>
      </div>

      {/* Capabilities & Operational Scope */}
      <div className="content-grid content-grid-2">
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Authorized Capabilities & Services</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {currentOrg.capabilities?.map(c => (
              <div key={c} style={{ padding: '8px 14px', background: 'var(--navy-50)', border: '1px solid var(--navy-200)', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--navy-900)' }}>
                ✓ {c}
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '16px' }}>Operational Coverage & Zones</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {currentOrg.coverageAreas?.map(cov => (
              <div key={cov} style={{ padding: '8px 14px', background: 'var(--green-50)', border: '1px solid var(--green-200)', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--green-900)' }}>
                📍 {cov}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
