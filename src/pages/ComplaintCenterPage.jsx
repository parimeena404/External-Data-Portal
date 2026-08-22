import React, { useState } from 'react';
import { DEMO_COMPLAINTS, COMPLAINT_CATEGORIES } from '../data/demoData';
import {
  AlertTriangle, MapPin, Camera, Clock, Shield, Search,
  Filter, CheckCircle2, AlertOctagon, List, Map as MapIcon,
  ChevronRight, ArrowRight, Activity, Flame, ShieldAlert
} from 'lucide-react';

export default function ComplaintCenterPage() {
  const [complaints, setComplaints] = useState(DEMO_COMPLAINTS);
  const [viewMode, setViewMode] = useState('list'); // list or map
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = complaints.filter(c => {
    const matchCat = selectedCategory === 'all' || c.category === selectedCategory;
    const matchSearch = c.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        c.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Municipal Complaint Center</h1>
          <p className="page-subtitle">
            Triage citizen environmental grievances, illegal dumping alerts, and SLA breach timelines.
          </p>
        </div>

        <div className="page-header-actions">
          <div style={{ display: 'flex', background: 'var(--grey-100)', padding: '2px', borderRadius: '6px' }}>
            <button
              className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setViewMode('list')}
            >
              <List size={14} />
              <span>List View</span>
            </button>
            <button
              className={`btn btn-sm ${viewMode === 'map' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setViewMode('map')}
            >
              <MapIcon size={14} />
              <span>Interactive Map</span>
            </button>
          </div>
        </div>
      </div>

      {/* SLA Alert Ticker */}
      <div className="card" style={{
        background: 'var(--orange-50)',
        border: '1px solid var(--orange-200)',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div className="flex items-center gap-3">
          <AlertOctagon size={20} style={{ color: 'var(--orange-600)' }} />
          <div>
            <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--orange-800)' }}>
              1 Complaint Escalated to Higher Authority (Pithampur Open Burning)
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--orange-700)', marginLeft: '8px' }}>
              • 2 Approaching 6-hour SLA Window in Vijay Nagar & MG Road
            </span>
          </div>
        </div>
        <span className="badge badge-danger">SLA Compliance: 94.2%</span>
      </div>

      {/* Category Pills & Search */}
      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="search-input-wrapper" style={{ width: '280px' }}>
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search complaints or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              className={`filter-chip ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All Categories ({complaints.length})
            </button>
            {COMPLAINT_CATEGORIES.slice(0, 6).map(cat => (
              <button
                key={cat}
                className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* View Mode: List vs Map */}
      {viewMode === 'list' ? (
        <div className="content-grid content-grid-23">
          {/* Complaints Table */}
          <div className="card">
            <div style={{ overflowX: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Grievance ID</th>
                    <th>Category & Location</th>
                    <th>Priority</th>
                    <th>AI Classification</th>
                    <th>Assigned Authority</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(cmp => (
                    <tr
                      key={cmp.id}
                      onClick={() => setSelectedComplaint(cmp)}
                      style={{
                        cursor: 'pointer',
                        background: selectedComplaint?.id === cmp.id ? 'var(--navy-50)' : 'transparent'
                      }}
                    >
                      <td>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{cmp.id}</span>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{cmp.category}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <MapPin size={12} />
                          <span>{cmp.location}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`badge badge-${cmp.priority === 'critical' ? 'danger' : cmp.priority === 'high' ? 'warning' : 'info'}`}>
                          {cmp.priority.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontSize: '0.8rem', color: 'var(--navy-700)', fontWeight: 500 }}>
                          🤖 {cmp.aiClassification}
                        </span>
                      </td>
                      <td>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{cmp.assignedAuthority}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{cmp.assignedTeam}</div>
                      </td>
                      <td>
                        <span className={`badge badge-${cmp.status === 'completed' ? 'success' : cmp.status === 'escalated' ? 'danger' : 'warning'}`}>
                          {cmp.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Side Drawer: Complaint Detail Inspector */}
          <div className="card" style={{ padding: '24px', position: 'sticky', top: '80px', height: 'fit-content' }}>
            {selectedComplaint ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="flex justify-between items-center">
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.1rem' }}>
                    {selectedComplaint.id}
                  </span>
                  <span className={`badge badge-${selectedComplaint.priority === 'critical' ? 'danger' : 'warning'}`}>
                    {selectedComplaint.priority.toUpperCase()}
                  </span>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--navy-900)' }}>
                    {selectedComplaint.category}
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                    <MapPin size={14} />
                    <span>{selectedComplaint.location}</span>
                  </div>
                </div>

                <div style={{ background: 'var(--grey-50)', padding: '12px', borderRadius: '6px', fontSize: '0.85rem' }}>
                  <strong>Description:</strong> {selectedComplaint.description}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.8rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Citizen Reporter:</span>
                    <div style={{ fontWeight: 600 }}>{selectedComplaint.reportedBy}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>Evidence Photos:</span>
                    <div style={{ fontWeight: 600 }}>📸 {selectedComplaint.evidence} Attachments</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>AI Tag:</span>
                    <div style={{ fontWeight: 600, color: 'var(--green-700)' }}>{selectedComplaint.aiClassification}</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>SLA Status:</span>
                    <div style={{ fontWeight: 600, color: selectedComplaint.slaStatus === 'escalated' ? 'var(--red-600)' : 'var(--orange-600)' }}>
                      {selectedComplaint.slaStatus.toUpperCase()}
                    </div>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '8px' }}>Action Escalation & Dispatch:</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <button className="btn btn-sm btn-primary w-full">
                      Dispatch Rapid Response Team
                    </button>
                    <button className="btn btn-sm btn-outline w-full" style={{ color: 'var(--red-600)', borderColor: 'var(--red-200)' }}>
                      Escalate to District Collectorate
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px 10px', color: 'var(--text-secondary)' }}>
                <AlertTriangle size={36} style={{ color: 'var(--grey-300)', margin: '0 auto 12px' }} />
                <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Select a Complaint</h4>
                <p style={{ fontSize: '0.8rem', marginTop: '4px' }}>Click any row to inspect citizen evidence, SLA timers, and dispatch units.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Map View */
        <div className="card" style={{ padding: '20px' }}>
          <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Geographic Complaint Incidents</h3>
            <span className="badge badge-info">6 Active Hotspot Pins</span>
          </div>

          <div style={{
            height: '480px',
            background: '#102a43',
            borderRadius: '12px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            {/* Simulated interactive map markers */}
            <div style={{ position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(#90cdf4 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

            {complaints.map((c, i) => (
              <div
                key={c.id}
                onClick={() => setSelectedComplaint(c)}
                style={{
                  position: 'absolute',
                  top: `${30 + (i * 12)}%`,
                  left: `${20 + (i * 14)}%`,
                  background: c.priority === 'critical' ? 'var(--red-500)' : 'var(--orange-500)',
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  transition: 'transform 0.2s',
                  transform: selectedComplaint?.id === c.id ? 'scale(1.15)' : 'scale(1)',
                  zIndex: selectedComplaint?.id === c.id ? 10 : 2
                }}
              >
                <span>📍 {c.category}</span>
              </div>
            ))}

            <div style={{ position: 'absolute', bottom: '16px', left: '16px', background: 'rgba(10,25,41,0.85)', padding: '12px 16px', borderRadius: '8px', backdropFilter: 'blur(6px)' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>Map Legend</div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '6px', fontSize: '0.75rem' }}>
                <span className="flex items-center gap-1"><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--red-500)' }} /> Critical (Immediate)</span>
                <span className="flex items-center gap-1"><span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--orange-500)' }} /> High Priority</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
