import React, { useState } from 'react';
import { DEMO_ORGANIZATIONS, ORGANIZATION_TYPES } from '../data/demoData';
import {
  MapPin, Search, Filter, ShieldCheck, CheckCircle2, Award,
  Users, Building2, Phone, Mail, Globe, ArrowRight, X
} from 'lucide-react';

export default function OrganizationMapPage() {
  const [selectedType, setSelectedType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrg, setSelectedOrg] = useState(DEMO_ORGANIZATIONS[0]);

  const filteredOrgs = DEMO_ORGANIZATIONS.filter(org => {
    const matchType = selectedType === 'all' || org.type === selectedType;
    const matchSearch = org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        org.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Interactive Organization Ecosystem Map</h1>
          <p className="page-subtitle">
            Geographic directory of verified municipal bodies, recycling facilities, NGOs, and research institutions.
          </p>
        </div>
      </div>

      {/* Filter Chips Bar */}
      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="search-input-wrapper" style={{ width: '280px' }}>
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search partner organizations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              className={`filter-chip ${selectedType === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedType('all')}
            >
              All Entities ({DEMO_ORGANIZATIONS.length})
            </button>
            {ORGANIZATION_TYPES.slice(0, 6).map(t => (
              <button
                key={t.id}
                className={`filter-chip ${selectedType === t.id ? 'active' : ''}`}
                onClick={() => setSelectedType(t.id)}
              >
                <span>{t.icon} {t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Map & Inspector Grid */}
      <div className="content-grid content-grid-23">
        {/* Interactive Simulated Map Canvas */}
        <div className="card" style={{
          height: '560px',
          background: '#0a1929',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '12px'
        }}>
          {/* Map Grid overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            opacity: 0.12,
            backgroundImage: 'radial-gradient(#90cdf4 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }} />

          {/* Render markers */}
          {filteredOrgs.map((org, idx) => (
            <div
              key={org.id}
              onClick={() => setSelectedOrg(org)}
              style={{
                position: 'absolute',
                top: `${20 + (idx * 7) % 70}%`,
                left: `${15 + (idx * 9) % 75}%`,
                background: selectedOrg?.id === org.id ? 'var(--green-500)' : '#102a43',
                color: 'white',
                padding: '6px 12px',
                borderRadius: '20px',
                border: '1.5px solid rgba(255,255,255,0.4)',
                boxShadow: '0 8px 16px rgba(0,0,0,0.5)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.75rem',
                fontWeight: 600,
                transition: 'all 0.2s',
                transform: selectedOrg?.id === org.id ? 'scale(1.15)' : 'scale(1)',
                zIndex: selectedOrg?.id === org.id ? 10 : 2
              }}
            >
              <span>{org.type === 'municipality' ? '🏙️' : org.type === 'recycler' ? '♻️' : org.type === 'ngo' ? '🌱' : '🏛️'}</span>
              <span>{org.name.slice(0, 18)}...</span>
            </div>
          ))}

          {/* Bottom map status HUD */}
          <div style={{
            position: 'absolute', bottom: '16px', left: '16px', right: '16px',
            background: 'rgba(16, 42, 67, 0.85)', backdropFilter: 'blur(8px)',
            padding: '12px 16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white',
            fontSize: '0.8rem'
          }}>
            <span className="flex items-center gap-2">
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--green-400)' }} />
              <span>Showing {filteredOrgs.length} verified stakeholder nodes across Central Grid</span>
            </span>
            <span style={{ color: 'rgba(255,255,255,0.6)' }}>Click marker to inspect entity dossier</span>
          </div>
        </div>

        {/* Selected Org Detail Panel */}
        <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {selectedOrg ? (
            <>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span className="badge badge-success flex items-center gap-1">
                    <CheckCircle2 size={12} />
                    <span>✓ Verified Organization</span>
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--navy-700)' }}>
                    ⭐ {selectedOrg.rating} / 5.0
                  </span>
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--navy-900)' }}>
                  {selectedOrg.name}
                </h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                  <MapPin size={14} />
                  <span>{selectedOrg.location}</span>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ background: 'var(--navy-50)', padding: '12px', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>ACTIVE TASKS</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--navy-900)' }}>{selectedOrg.activeTasks}</div>
                </div>
                <div style={{ background: 'var(--green-50)', padding: '12px', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>PERFORMANCE SCORE</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--green-700)' }}>{selectedOrg.performanceScore} / 100</div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy-800)', marginBottom: '8px' }}>
                  OPERATIONAL COVERAGE
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {selectedOrg.coverage?.map(cov => (
                    <span key={cov} className="badge badge-neutral">{cov}</span>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy-800)', marginBottom: '8px' }}>
                  VERIFIED CAPABILITIES
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {selectedOrg.capabilities?.map(cap => (
                    <span key={cap} className="badge badge-navy">✓ {cap}</span>
                  ))}
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--navy-800)', marginBottom: '8px' }}>
                  LIFETIME RECOVERY IMPACT
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <strong>{selectedOrg.impactKg?.toLocaleString() || '842,000'} kg</strong> total recovered • <strong>{selectedOrg.co2Avoided || '421'} T CO₂</strong> avoided
                </div>
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', gap: '10px' }}>
                <a href={`/partner-discovery`} className="btn btn-sm btn-primary w-full flex items-center justify-center gap-1">
                  <span>Send Collaboration Request</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
              Select an organization marker to view detailed operational profile.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
