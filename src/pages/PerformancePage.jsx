import React from 'react';
import { useApp } from '../context/AppContext';
import { PERFORMANCE_METRICS } from '../data/demoData';
import {
  Award, TrendingUp, CheckCircle2, Clock, Activity,
  ThumbsUp, ShieldCheck, FileCheck, ArrowUpRight
} from 'lucide-react';

export default function PerformancePage() {
  const { currentOrg } = useApp();

  const metricsList = [
    { label: 'Average Response Time', value: PERFORMANCE_METRICS.responseTime.value, target: PERFORMANCE_METRICS.responseTime.target, score: PERFORMANCE_METRICS.responseTime.score, desc: 'Time elapsed between citizen report and initial team dispatch' },
    { label: 'SLA Task Completion Rate', value: PERFORMANCE_METRICS.completionRate.value, target: PERFORMANCE_METRICS.completionRate.target, score: PERFORMANCE_METRICS.completionRate.score, desc: 'Percentage of assigned tasks closed within defined SLA window' },
    { label: 'Grievance Resolution Rate', value: PERFORMANCE_METRICS.resolutionRate.value, target: PERFORMANCE_METRICS.resolutionRate.target, score: PERFORMANCE_METRICS.resolutionRate.score, desc: 'Citizens validating that cleanup action met quality standards' },
    { label: 'Telemetry & Data Quality', value: PERFORMANCE_METRICS.dataQuality.value, target: PERFORMANCE_METRICS.dataQuality.target, score: PERFORMANCE_METRICS.dataQuality.score, desc: 'Accuracy and completeness of weighbridge & sensor uploads' },
    { label: 'Citizen Satisfaction Index', value: PERFORMANCE_METRICS.citizenSatisfaction.value, target: PERFORMANCE_METRICS.citizenSatisfaction.target, score: PERFORMANCE_METRICS.citizenSatisfaction.score, desc: 'Average user feedback rating on mobile app after task completion' },
    { label: 'Total Tasks Executed', value: PERFORMANCE_METRICS.tasksCompleted.value, target: PERFORMANCE_METRICS.tasksCompleted.target, score: PERFORMANCE_METRICS.tasksCompleted.score, desc: 'Cumulative volume of verified municipal field actions' },
    { label: 'Certified Carbon Abatement', value: PERFORMANCE_METRICS.environmentalImpact.value, target: PERFORMANCE_METRICS.environmentalImpact.target, score: PERFORMANCE_METRICS.environmentalImpact.score, desc: 'Tonnage of greenhouse gas emissions displaced' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Organization Performance & Accountability Score</h1>
          <p className="page-subtitle">
            Transparent operational metrics benchmarked against national standards and SLA contracts.
          </p>
        </div>
      </div>

      {/* Main Scorecard Banner */}
      <div className="card" style={{
        padding: '32px',
        background: 'linear-gradient(135deg, #102a43 0%, #243b53 100%)',
        color: 'white',
        borderRadius: '16px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <span className="badge badge-success" style={{ marginBottom: '8px' }}>
              ✓ NATIONAL TIER-1 ACCREDITED ENTITY
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white' }}>
              {currentOrg.name} Performance Score
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', marginTop: '4px' }}>
              Audited index based on 7 operational vectors • Last evaluation: August 2026
            </p>
          </div>

          <div style={{
            background: 'rgba(255,255,255,0.08)',
            border: '2px solid rgba(255,255,255,0.2)',
            borderRadius: '16px',
            padding: '20px 32px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--green-300)', lineHeight: 1 }}>
              {currentOrg.performanceScore || '92.4'}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Out of 100.0 Maximum
            </div>
          </div>
        </div>
      </div>

      {/* Measurable KPIs Breakdown Table */}
      <div className="card">
        <div className="card-header">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Operational KPI Audit Breakdown</h3>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Indicator / Vector</th>
                <th>Measured Value</th>
                <th>National Target</th>
                <th>Score Index</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {metricsList.map((m, idx) => (
                <tr key={idx}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{m.label}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{m.desc}</div>
                  </td>
                  <td><strong style={{ fontSize: '0.95rem' }}>{m.value}</strong></td>
                  <td><span style={{ color: 'var(--text-muted)' }}>{m.target}</span></td>
                  <td>
                    <div className="flex items-center gap-2" style={{ width: '140px' }}>
                      <div className="progress-bar" style={{ flex: 1 }}>
                        <div className="progress-fill green" style={{ width: `${m.score}%` }} />
                      </div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{m.score}/100</span>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-success">
                      ✓ EXCEEDS TARGET
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
