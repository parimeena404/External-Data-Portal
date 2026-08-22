import React, { useState } from 'react';
import { AI_INSIGHTS } from '../data/demoData';
import {
  Brain, Sparkles, AlertTriangle, ArrowRight, CheckCircle2,
  TrendingUp, Activity, Cpu, ShieldCheck, Zap, RefreshCw, X
} from 'lucide-react';

export default function AiIntelligencePage() {
  const [insights, setInsights] = useState(AI_INSIGHTS);
  const [filterType, setFilterType] = useState('all');
  const [executedIds, setExecutedIds] = useState([]);

  const filtered = insights.filter(ins => {
    return filterType === 'all' || ins.type === filterType;
  });

  const handleExecute = (id) => {
    setExecutedIds(prev => [...prev, id]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">AI Environmental Intelligence Center</h1>
          <p className="page-subtitle">
            Autonomous anomaly detection, predictive waste surge modeling, and automated dispatch optimization.
          </p>
        </div>

        <div className="page-header-actions">
          <button className="btn btn-sm btn-outline flex items-center gap-1">
            <RefreshCw size={14} />
            <span>Re-run Neural Anomaly Scan</span>
          </button>
        </div>
      </div>

      {/* AI Pulse Status Banner */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, #0a1929 0%, #102a43 100%)',
        color: 'white',
        padding: '24px',
        border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '12px',
              background: 'linear-gradient(135deg, var(--green-400), var(--green-600))',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
            }}>
              <Brain size={26} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white' }}>
                  ECO-SMART Neural Intelligence Model v4.2
                </h3>
                <span className="badge badge-success">Online & Continuous</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', marginTop: '2px' }}>
                Continuously analyzing 420 telemetry sensors, 1,280 weekly citizen reports, and weather telemetry.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--green-300)' }}>94.6%</div>
              <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)' }}>Prediction Confidence</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="tabs">
        <div className={`tab ${filterType === 'all' ? 'active' : ''}`} onClick={() => setFilterType('all')}>
          All AI Signals ({insights.length})
        </div>
        <div className={`tab ${filterType === 'hotspot' ? 'active' : ''}`} onClick={() => setFilterType('hotspot')}>
          Hotspots & Waste Surges
        </div>
        <div className={`tab ${filterType === 'anomaly' ? 'active' : ''}`} onClick={() => setFilterType('anomaly')}>
          Critical Anomalies
        </div>
        <div className={`tab ${filterType === 'gap' ? 'active' : ''}`} onClick={() => setFilterType('gap')}>
          Collection Resource Gaps
        </div>
        <div className={`tab ${filterType === 'opportunity' ? 'active' : ''}`} onClick={() => setFilterType('opportunity')}>
          Circular Opportunities
        </div>
      </div>

      {/* AI Insights Cards Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filtered.map(item => {
          const isExecuted = executedIds.includes(item.id);
          return (
            <div key={item.id} className="card" style={{ padding: '24px', borderLeft: `4px solid ${item.severity === 'critical' ? 'var(--red-500)' : item.severity === 'high' ? 'var(--orange-500)' : 'var(--blue-500)'}` }}>
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.85rem', color: 'var(--navy-700)' }}>
                    {item.id}
                  </span>
                  <span className={`badge badge-${item.severity === 'critical' ? 'danger' : item.severity === 'high' ? 'warning' : 'info'}`}>
                    {item.severity.toUpperCase()} PRIORITY
                  </span>
                  <span className="badge badge-neutral" style={{ textTransform: 'capitalize' }}>
                    {item.type}
                  </span>
                </div>

                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--green-700)' }}>
                  🤖 {item.confidence}% Model Confidence
                </div>
              </div>

              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--navy-900)', marginTop: '10px' }}>
                {item.title}
              </h3>

              <p style={{ fontSize: '0.9rem', color: 'var(--navy-800)', marginTop: '6px', lineHeight: 1.5 }}>
                {item.description}
              </p>

              {/* Recommended Action & Org Box */}
              <div style={{
                background: 'var(--navy-50)',
                padding: '16px',
                borderRadius: '8px',
                marginTop: '16px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '16px'
              }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--navy-800)', textTransform: 'uppercase' }}>
                    RECOMMENDED MITIGATION / DISPATCH:
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--navy-900)', marginTop: '2px', fontWeight: 500 }}>
                    {item.recommendation}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--navy-800)', textTransform: 'uppercase' }}>
                    RELEVANT ECOSYSTEM ENTITY:
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--navy-900)', marginTop: '2px', fontWeight: 600 }}>
                    🏢 {item.relevantOrg}
                  </div>
                </div>
              </div>

              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-light)',
                flexWrap: 'wrap', gap: '8px'
              }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Detected {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Auto-dispatched to triage queue
                </span>

                {isExecuted ? (
                  <span className="badge badge-success flex items-center gap-1" style={{ padding: '6px 14px' }}>
                    <CheckCircle2 size={14} />
                    <span>Action Plan Dispatched to Field Team</span>
                  </span>
                ) : (
                  <button
                    onClick={() => handleExecute(item.id)}
                    className="btn btn-sm btn-primary flex items-center gap-1"
                  >
                    <Zap size={14} />
                    <span>Execute AI Recommended Action</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
