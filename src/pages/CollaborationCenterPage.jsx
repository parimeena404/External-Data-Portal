import React, { useState } from 'react';
import { DEMO_COLLABORATIONS } from '../data/demoData';
import {
  Handshake, Plus, CheckCircle2, Clock, Users, ArrowRight,
  ShieldCheck, FileText, Send, Building2, ChevronRight, X
} from 'lucide-react';

export default function CollaborationCenterPage() {
  const [collabs, setCollabs] = useState(DEMO_COLLABORATIONS);
  const [activeTab, setActiveTab] = useState('active'); // active, received, sent
  const [showNewModal, setShowNewModal] = useState(false);
  const [newCollab, setNewCollab] = useState({ partner: '', title: '', desc: '' });

  const activeCollabs = collabs.filter(c => c.status === 'active');
  const pendingCollabs = collabs.filter(c => c.status === 'pending');

  const handleCreate = (e) => {
    e.preventDefault();
    const created = {
      id: `COLLAB-00${collabs.length + 1}`,
      from: 'Indore Municipal Corporation',
      fromType: 'municipality',
      to: newCollab.partner || 'ECO Recycle India',
      toType: 'recycler',
      type: newCollab.title,
      status: 'pending',
      startDate: null,
      description: newCollab.desc
    };
    setCollabs([created, ...collabs]);
    setShowNewModal(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Collaboration Center</h1>
          <p className="page-subtitle">
            Formal institutional alliances between Municipalities, Recyclers, NGOs, Corporates, and Research Labs.
          </p>
        </div>

        <div className="page-header-actions">
          <button onClick={() => setShowNewModal(true)} className="btn btn-sm btn-primary flex items-center gap-1">
            <Plus size={16} />
            <span>Create New Collaboration</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <div className={`tab ${activeTab === 'active' ? 'active' : ''}`} onClick={() => setActiveTab('active')}>
          Active Collaborations ({activeCollabs.length})
        </div>
        <div className={`tab ${activeTab === 'pending' ? 'active' : ''}`} onClick={() => setActiveTab('pending')}>
          Pending & Sent Requests ({pendingCollabs.length})
        </div>
      </div>

      {/* Collaboration Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {(activeTab === 'active' ? activeCollabs : pendingCollabs).map(collab => (
          <div key={collab.id} className="card" style={{ padding: '24px' }}>
            <div className="flex justify-between items-start flex-wrap gap-3">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--navy-700)' }}>
                    {collab.id}
                  </span>
                  <span className={`badge badge-${collab.status === 'active' ? 'success' : 'warning'}`}>
                    {collab.status.toUpperCase()}
                  </span>
                  {collab.startDate && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Active since {new Date(collab.startDate).toLocaleDateString()}
                    </span>
                  )}
                </div>

                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--navy-900)' }}>
                  {collab.type}
                </h3>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ textAlign: 'center', background: 'var(--navy-50)', padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem' }}>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.65rem' }}>INITIATOR</div>
                  <strong style={{ color: 'var(--navy-900)' }}>{collab.from}</strong>
                </div>
                <ArrowRight size={16} style={{ color: 'var(--grey-400)' }} />
                <div style={{ textAlign: 'center', background: 'var(--green-50)', padding: '6px 12px', borderRadius: '6px', fontSize: '0.8rem' }}>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.65rem' }}>PARTNER</div>
                  <strong style={{ color: 'var(--green-800)' }}>{collab.to}</strong>
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '12px', lineHeight: 1.5 }}>
              {collab.description}
            </p>

            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-light)',
              fontSize: '0.8rem', color: 'var(--text-secondary)', flexWrap: 'wrap', gap: '8px'
            }}>
              <span className="flex items-center gap-1">
                <ShieldCheck size={14} style={{ color: 'var(--green-600)' }} />
                <span>ECO-SMART Institutional MoU Framework Binding</span>
              </span>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-sm btn-outline">View Joint Action Plan</button>
                <button className="btn btn-sm btn-outline">Message Partner</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {showNewModal && (
        <div className="modal-overlay" onClick={() => setShowNewModal(false)}>
          <div className="modal" style={{ maxWidth: '520px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Initiate Formal Alliance</h3>
              <button onClick={() => setShowNewModal(false)} className="btn-icon btn-ghost"><X size={18} /></button>
            </div>
            <form onSubmit={handleCreate}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Target Organization *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. ECO Recycle India Pvt Ltd"
                    value={newCollab.partner}
                    onChange={(e) => setNewCollab({ ...newCollab, partner: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Partnership Title *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. City-Wide Plastic Waste Offtake Agreement"
                    value={newCollab.title}
                    onChange={(e) => setNewCollab({ ...newCollab, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Operational Scope & Obligations</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Define obligations, collection schedules, and verification metrics..."
                    value={newCollab.desc}
                    onChange={(e) => setNewCollab({ ...newCollab, desc: e.target.value })}
                    rows={3}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setShowNewModal(false)} className="btn btn-outline">Cancel</button>
                <button type="submit" className="btn btn-primary">Publish Collaboration Proposal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
