import React, { useState } from 'react';
import { API_INTEGRATIONS } from '../data/demoData';
import {
  Zap, Code, Key, ShieldCheck, CheckCircle2, AlertTriangle,
  RefreshCw, Copy, Check, ExternalLink, Globe, Database
} from 'lucide-react';

export default function ApiIntegrationPage() {
  const [integrations, setIntegrations] = useState(API_INTEGRATIONS);
  const [copiedKey, setCopiedKey] = useState(false);
  const [activeTab, setActiveTab] = useState('endpoints');

  const handleCopyKey = () => {
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">API Integration & Telemetry Gateway</h1>
          <p className="page-subtitle">
            Secure REST API endpoints, webhook subscriptions, and high-frequency IoT environmental streaming.
          </p>
        </div>
      </div>

      {/* Security Best Practice Notice */}
      <div className="card" style={{
        background: 'var(--navy-50)',
        border: '1.5px solid var(--navy-200)',
        padding: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div className="flex items-center gap-3">
          <ShieldCheck size={24} style={{ color: 'var(--navy-700)' }} />
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--navy-900)' }}>
              Enterprise Zero-Trust API Key Architecture
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--navy-700)', marginTop: '2px' }}>
              All client keys are hashed using SHA-256 with scoped rate-limiting. Environment variables (<code style={{ fontFamily: 'var(--font-mono)' }}>ECO_SMART_AUTH_KEY</code>) recommended for server integration.
            </p>
          </div>
        </div>

        <button onClick={handleCopyKey} className="btn btn-sm btn-outline flex items-center gap-1">
          {copiedKey ? <Check size={14} style={{ color: 'var(--green-600)' }} /> : <Copy size={14} />}
          <span>{copiedKey ? 'Key Copied!' : 'Copy Active Bearer Token'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <div className={`tab ${activeTab === 'endpoints' ? 'active' : ''}`} onClick={() => setActiveTab('endpoints')}>
          Active Endpoint Health & Status ({integrations.length})
        </div>
        <div className={`tab ${activeTab === 'docs' ? 'active' : ''}`} onClick={() => setActiveTab('docs')}>
          REST API Documentation & Schemas
        </div>
        <div className={`tab ${activeTab === 'webhooks' ? 'active' : ''}`} onClick={() => setActiveTab('webhooks')}>
          Webhook Subscriptions
        </div>
      </div>

      {/* Endpoints Table */}
      {activeTab === 'endpoints' && (
        <div className="card">
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Telemetry Endpoint</th>
                  <th>Status</th>
                  <th>Last Sync Time</th>
                  <th>Ingested Records</th>
                  <th>Error Rate</th>
                  <th>Rate Limit</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {integrations.map(ep => (
                  <tr key={ep.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{ep.name}</div>
                      <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                        https://api.eco-smart.in/v1/telemetry/{ep.id}
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-${ep.status === 'healthy' ? 'success' : 'warning'}`}>
                        {ep.status.toUpperCase()}
                      </span>
                    </td>
                    <td>{new Date(ep.lastSync).toLocaleTimeString()}</td>
                    <td><strong>{ep.records.toLocaleString()}</strong></td>
                    <td>
                      <span style={{ color: ep.errors > 0 ? 'var(--orange-600)' : 'var(--green-700)', fontWeight: 600 }}>
                        {ep.errors} errors (0.00{ep.errors}%)
                      </span>
                    </td>
                    <td><span className="badge badge-neutral">{ep.rateLimit}</span></td>
                    <td>
                      <button className="btn btn-sm btn-outline">Test Ping</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Documentation Snippet */}
      {activeTab === 'docs' && (
        <div className="card" style={{ padding: '28px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '16px' }}>Ingest Citizen Complaint / Waste Payload</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Send HTTP POST requests with JSON body containing GPS coordinates and sensor metadata:
          </p>

          <pre style={{
            background: '#0a1929',
            color: '#c3ecd5',
            padding: '20px',
            borderRadius: '8px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            overflowX: 'auto'
          }}>
{`// POST https://api.eco-smart.in/v1/tasks/ingest
// Authorization: Bearer \${process.env.ECO_SMART_AUTH_KEY}

{
  "source_entity_id": "ORG-2024-0847",
  "category": "E-Waste",
  "priority": "high",
  "location": {
    "lat": 22.7196,
    "lng": 75.8577,
    "ward": "Ward 12, MG Road"
  },
  "tonnage_kg": 450.0,
  "verified_status": "pending_action"
}`}
          </pre>
        </div>
      )}

      {/* Webhooks Tab */}
      {activeTab === 'webhooks' && (
        <div className="card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>Active Webhook Triggers</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
            ECO-SMART fires realtime webhook events to your municipal ERP whenever tasks are reported, verified, or escalated.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ padding: '16px', background: 'var(--grey-50)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>task.escalated (Critical Breach)</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>Endpoint: https://imc.gov.in/api/v2/webhooks/escalations</div>
              </div>
              <span className="badge badge-success">ACTIVE</span>
            </div>

            <div style={{ padding: '16px', background: 'var(--grey-50)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>proof.verified (Reward Issuance)</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>Endpoint: https://imc.gov.in/api/v2/webhooks/rewards</div>
              </div>
              <span className="badge badge-success">ACTIVE</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
