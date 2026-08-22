import React from 'react';
import { DEMO_ESCALATIONS } from '../data/demoData';
import {
  ShieldAlert, AlertTriangle, Clock, CheckCircle2,
  ArrowRight, Activity, Flame, Shield, ArrowUpRight
} from 'lucide-react';

export default function EscalationsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">SLA Alert & Escalation Ladder</h1>
          <p className="page-subtitle">
            Autonomous grievance tracking escalating unaddressed complaints from local units to higher state authorities.
          </p>
        </div>
      </div>

      {/* Escalation Framework Protocol Diagram */}
      <div className="card" style={{ padding: '24px', background: '#0a1929', color: 'white' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'white', marginBottom: '16px' }}>
          Autonomous 4-Tier Escalation Protocol
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '4px solid #3182ce' }}>
            <div style={{ fontSize: '0.75rem', color: '#90cdf4', fontWeight: 700 }}>LEVEL 1: NORMAL</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'white', marginTop: '4px' }}>Local Ward Unit</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', marginTop: '4px' }}>0 - 4 Hours from citizen filing</div>
          </div>

          <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '4px solid #dd6b20' }}>
            <div style={{ fontSize: '0.75rem', color: '#fbd38d', fontWeight: 700 }}>LEVEL 2: WARNING</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'white', marginTop: '4px' }}>Zonal Operations Head</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', marginTop: '4px' }}>4 - 8 Hours (Approaching SLA)</div>
          </div>

          <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '4px solid #e53e3e' }}>
            <div style={{ fontSize: '0.75rem', color: '#feb2b2', fontWeight: 700 }}>LEVEL 3: ESCALATED</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'white', marginTop: '4px' }}>Municipal Commissioner</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', marginTop: '4px' }}>8 - 16 Hours (SLA Breached)</div>
          </div>

          <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', borderLeft: '4px solid #c53030' }}>
            <div style={{ fontSize: '0.75rem', color: '#feb2b2', fontWeight: 700 }}>LEVEL 4: HIGHER AUTHORITY</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'white', marginTop: '4px' }}>District Collector / State PCB</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', marginTop: '4px' }}>16+ Hours (Statutory Intervention)</div>
          </div>
        </div>
      </div>

      {/* Active Escalated Incidents List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Active Escalated Incidents</h3>

        {DEMO_ESCALATIONS.map(esc => (
          <div key={esc.id} className="card" style={{ padding: '24px' }}>
            <div className="flex justify-between items-start flex-wrap gap-2" style={{ marginBottom: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.9rem', color: 'var(--navy-800)' }}>
                    {esc.id}
                  </span>
                  <span className="badge badge-danger">
                    {esc.currentLevel.toUpperCase()}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Linked Grievance: <strong>{esc.complaintId}</strong>
                  </span>
                </div>

                <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--navy-900)', marginTop: '6px' }}>
                  {esc.category} — {esc.location}
                </h4>
              </div>

              <button className="btn btn-sm btn-danger">
                Dispatch Immediate Intervention Unit
              </button>
            </div>

            {/* Escalation Step Timeline */}
            <div style={{ marginTop: '16px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--navy-700)', marginBottom: '12px' }}>
                ESCALATION LIFECYCLE AUDIT TRAIL:
              </div>

              <div className="timeline">
                {esc.timeline.map((step, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className={`timeline-dot ${step.level === 'escalated' ? 'danger' : step.level === 'warning' ? 'warning' : 'success'}`} />
                    <div className="timeline-content">
                      <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--navy-900)' }}>
                        {step.status}
                      </div>
                      <div className="timeline-time">{step.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
