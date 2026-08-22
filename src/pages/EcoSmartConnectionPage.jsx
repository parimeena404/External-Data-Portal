import React, { useState } from 'react';
import {
  Network, ArrowRight, ArrowDown, Users, Cpu, ShieldCheck,
  CheckCircle2, Award, Zap, Building2, Trees, Sparkles, ExternalLink
} from 'lucide-react';

export default function EcoSmartConnectionPage() {
  const [activeStep, setActiveStep] = useState(3);

  const workflowSteps = [
    { num: 1, label: 'Citizen Reports Waste / Grievance', actor: 'Citizen Mobile Web', desc: 'Citizen uploads geotagged photo of waste overflow, illegal dumping, or request on eco-smart.in', icon: '📱' },
    { num: 2, label: 'ECO-SMART Core Ingestion', actor: 'Cloud Telemetry Engine', desc: 'System parses GPS coordinates, validates EXIF timestamps, and checks for duplicates', icon: '☁️' },
    { num: 3, label: 'AI Evaluation & Smart Routing', actor: 'Neural Model v4.2', desc: 'AI evaluates severity, organization capability, proximity (2.4 km), and 42 min response speed', icon: '🤖' },
    { num: 4, label: 'Authority & Partner Portal Dispatch', actor: 'This Portal Interface', desc: 'Municipal body, recycler, or NGO receives task on universal triage center and dispatches team', icon: '🏢' },
    { num: 5, label: 'Ground Action & Evidence Capture', actor: 'Field Operations Unit', desc: 'Compactor truck/cleanup crew recovers waste and captures timestamped completion photos', icon: '🚛' },
    { num: 6, label: 'Cryptographic Proof Verification', actor: 'Automated + Officer Audit', desc: 'Evidence metadata validated against original GPS coordinates with tamper-proof hashing', icon: '🛡️' },
    { num: 7, label: 'Citizen Update & Eco-Credits Awarded', actor: 'Citizen Rewards Layer', desc: 'Citizen receives push confirmation and redeemable green points for sustainable commerce', icon: '🎁' },
    { num: 8, label: 'Environmental Carbon Ledger Recording', actor: 'National Analytics Grid', desc: 'Diverted kg added to municipal circular balance; CO₂ avoided credited to state dashboard', icon: '🌍' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">ECO-SMART Ecosystem Interconnection Protocol</h1>
          <p className="page-subtitle">
            How citizen activity flows from public reporting to authority dispatch, proof verification, and national impact.
          </p>
        </div>

        <div className="page-header-actions">
          <a href="https://eco-smart.in" target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline flex items-center gap-1">
            <ExternalLink size={14} />
            <span>Open Citizen App Website</span>
          </a>
        </div>
      </div>

      {/* Architecture Flow Diagram */}
      <div className="card" style={{ padding: '32px', background: '#0a1929', color: 'white' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'white', textAlign: 'center', marginBottom: '32px' }}>
          Real-Time Closed-Loop Sustainability Architecture
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '800px', margin: '0 auto' }}>
          {workflowSteps.map((step, idx) => (
            <React.Fragment key={step.num}>
              <div
                onClick={() => setActiveStep(step.num)}
                style={{
                  background: activeStep === step.num ? 'rgba(26, 154, 90, 0.2)' : 'rgba(255,255,255,0.05)',
                  border: activeStep === step.num ? '2px solid var(--green-400)' : '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  padding: '20px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  transition: 'all 0.2s',
                  boxShadow: activeStep === step.num ? '0 0 20px rgba(26, 154, 90, 0.3)' : 'none'
                }}
              >
                <div style={{
                  width: '48px', height: '48px', borderRadius: '10px',
                  background: activeStep === step.num ? 'var(--green-500)' : 'rgba(255,255,255,0.1)',
                  color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem', flexShrink: 0
                }}>
                  {step.icon}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--green-300)', textTransform: 'uppercase' }}>
                      PHASE 0{step.num} • {step.actor}
                    </span>
                    {activeStep === step.num && (
                      <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>CURRENT FOCUS</span>
                    )}
                  </div>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'white', marginTop: '2px' }}>
                    {step.label}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', marginTop: '4px', lineHeight: 1.5 }}>
                    {step.desc}
                  </p>
                </div>
              </div>

              {idx < workflowSteps.length - 1 && (
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <ArrowDown size={18} style={{ color: 'rgba(255,255,255,0.3)' }} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
