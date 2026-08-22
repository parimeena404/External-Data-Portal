import React, { useState } from 'react';
import { DEMO_ORGANIZATIONS, CAPABILITIES } from '../data/demoData';
import {
  Search, Users, Handshake, Filter, Star, CheckCircle2,
  MapPin, Shield, Send, ArrowRight, X, Sparkles, Building2
} from 'lucide-react';

export default function PartnerDiscoveryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCapability, setSelectedCapability] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedPartner, setSelectedPartner] = useState(null);
  const [showCollabModal, setShowCollabModal] = useState(false);
  const [collabSubject, setCollabSubject] = useState('');
  const [collabProposal, setCollabProposal] = useState('');
  const [collabSent, setCollabSent] = useState(false);

  const filtered = DEMO_ORGANIZATIONS.filter(org => {
    const matchCap = selectedCapability === 'all' || org.capabilities?.includes(selectedCapability);
    const matchSearch = org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        org.typeLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        org.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCap && matchSearch;
  });

  const handleSendRequest = (e) => {
    e.preventDefault();
    setCollabSent(true);
    setTimeout(() => {
      setCollabSent(false);
      setShowCollabModal(false);
      setCollabSubject('');
      setCollabProposal('');
    }, 1600);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Find an Environmental Partner</h1>
          <p className="page-subtitle">
            Discover authorized recyclers, municipal partners, research labs, and CSR initiatives across India.
          </p>
        </div>
      </div>

      {/* Discovery Search & Capability Filters */}
      <div className="card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div className="search-input-wrapper" style={{ flex: 1, minWidth: '280px' }}>
              <Search size={16} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder="Search by specialty: e.g. E-Waste Recycling, CSR Funding, Biomethanation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="form-select"
              value={selectedCapability}
              onChange={(e) => setSelectedCapability(e.target.value)}
              style={{ width: '220px' }}
            >
              <option value="all">All Capabilities</option>
              {CAPABILITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Popular Searches:</span>
            {['E-Waste', 'Recycling', 'Plastic Waste', 'CSR', 'Education', 'Environmental Monitoring'].map(tag => (
              <button
                key={tag}
                className={`filter-chip ${selectedCapability === tag ? 'active' : ''}`}
                onClick={() => setSelectedCapability(selectedCapability === tag ? 'all' : tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Partner Results Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '20px'
      }}>
        {filtered.map(org => (
          <div key={org.id} className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="flex justify-between items-start">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span className="badge badge-success flex items-center gap-1">
                    <CheckCircle2 size={10} />
                    <span>Verified</span>
                  </span>
                  <span className="badge badge-neutral">{org.typeLabel}</span>
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '8px', color: 'var(--navy-900)' }}>
                  {org.name}
                </h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                  <MapPin size={12} />
                  <span>{org.location}</span>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--navy-900)' }}>⭐ {org.rating}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{org.completedTasks} tasks done</div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--navy-700)', marginBottom: '6px' }}>
                CAPABILITIES & SPECIALIZATIONS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                {org.capabilities?.map(c => (
                  <span key={c} className="badge badge-navy" style={{ fontSize: '0.7rem' }}>{c}</span>
                ))}
              </div>
            </div>

            <div style={{ background: 'var(--grey-50)', padding: '10px 12px', borderRadius: '6px', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between' }}>
              <span>Coverage: <strong>{org.coverage?.join(', ')}</strong></span>
              <span>Score: <strong style={{ color: 'var(--green-700)' }}>{org.performanceScore}%</strong></span>
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', gap: '8px', paddingTop: '8px' }}>
              <button
                onClick={() => {
                  setSelectedPartner(org);
                  setShowCollabModal(true);
                }}
                className="btn btn-sm btn-primary w-full flex items-center justify-center gap-1"
              >
                <Handshake size={14} />
                <span>Send Collaboration Request</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Collaboration Request Modal */}
      {showCollabModal && selectedPartner && (
        <div className="modal-overlay" onClick={() => setShowCollabModal(false)}>
          <div className="modal" style={{ maxWidth: '560px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Initiate Ecosystem Collaboration</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Request formal partnership with <strong>{selectedPartner.name}</strong>
                </p>
              </div>
              <button onClick={() => setShowCollabModal(false)} className="btn-icon btn-ghost">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSendRequest}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {collabSent ? (
                  <div style={{ textAlign: 'center', padding: '32px', color: 'var(--green-600)' }}>
                    <CheckCircle2 size={48} style={{ margin: '0 auto 12px' }} />
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Collaboration Request Sent!</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Notification delivered to {selectedPartner.name}'s authorized representative. Track updates in your Collaboration Center.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="form-group">
                      <label className="form-label">Partnership Scope / Title *</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Municipal E-Waste Processing Partnership"
                        value={collabSubject}
                        onChange={(e) => setCollabSubject(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Collaboration Category</label>
                      <select className="form-select">
                        <option>Material Recovery & Recycling Offtake</option>
                        <option>CSR Funding & Community Campaigns</option>
                        <option>Environmental Data Sharing & Sensor Feeds</option>
                        <option>Fleet / Logistics Support</option>
                        <option>Educational Awareness Drive</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Proposal Details & Responsibilities *</label>
                      <textarea
                        className="form-textarea"
                        placeholder="Outline operational terms, volume expectations, or coordination requirements..."
                        value={collabProposal}
                        onChange={(e) => setCollabProposal(e.target.value)}
                        rows={4}
                        required
                      />
                    </div>
                  </>
                )}
              </div>

              {!collabSent && (
                <div className="modal-footer">
                  <button type="button" onClick={() => setShowCollabModal(false)} className="btn btn-outline">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary flex items-center gap-1">
                    <Send size={14} />
                    <span>Transmit Official Request</span>
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
