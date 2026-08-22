import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  FileText, Download, Printer, Eye, Calendar,
  CheckCircle2, Sparkles, Filter, FileSpreadsheet, Share2
} from 'lucide-react';

export default function ReportingPage() {
  const { currentOrg } = useApp();
  const [selectedReport, setSelectedReport] = useState('monthly_impact');
  const [reportMonth, setReportMonth] = useState('August 2026');
  const [isGenerating, setIsGenerating] = useState(false);

  const reportTypes = [
    { id: 'monthly_impact', title: 'Monthly Environmental Impact & Carbon Report', desc: 'Audited diversion metrics, CO₂ abatement certificates, and resource savings' },
    { id: 'waste_mrf', title: 'Municipal Waste & Circular Mass Balance Report', desc: 'Detailed MRF incoming tons, baling purity, and landfill residual ratios' },
    { id: 'grievance_sla', title: 'Citizen Grievance & SLA Resolution Audit', desc: 'Ward-level resolution velocities, breach percentages, and citizen ratings' },
    { id: 'csr_sustainability', title: 'Corporate CSR Environmental Alignment Report', desc: 'Audited sustainability compliance documentation for corporate partners' },
    { id: 'data_contribution', title: 'Data Contribution & IoT Telemetry Digest', desc: 'Summary of uploaded datasets, schema validations, and API call volumes' },
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      window.print();
    }, 1200);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Institutional Reporting & Audit Center</h1>
          <p className="page-subtitle">
            Generate formal environmental certificates, municipal performance digests, and CSR compliance dossiers.
          </p>
        </div>

        <div className="page-header-actions">
          <button onClick={handleGenerate} className="btn btn-sm btn-primary flex items-center gap-1">
            <Download size={14} />
            <span>Export Official PDF Report</span>
          </button>
        </div>
      </div>

      {/* Report Selector & Date Filter */}
      <div className="card" style={{ padding: '20px' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--navy-800)' }}>Report Audit Period:</span>
            <select
              className="form-select"
              value={reportMonth}
              onChange={(e) => setReportMonth(e.target.value)}
              style={{ width: '180px', padding: '6px 12px' }}
            >
              <option>August 2026</option>
              <option>July 2026</option>
              <option>June 2026</option>
              <option>Q2 2026 (Consolidated)</option>
              <option>Annual 2025-2026</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => window.print()} className="btn btn-sm btn-outline flex items-center gap-1">
              <Printer size={14} />
              <span>Print Preview</span>
            </button>
            <button className="btn btn-sm btn-outline flex items-center gap-1">
              <FileSpreadsheet size={14} />
              <span>Export Raw CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Report Types Catalog */}
      <div className="content-grid content-grid-3">
        {reportTypes.map(rep => (
          <div
            key={rep.id}
            onClick={() => setSelectedReport(rep.id)}
            className="card"
            style={{
              padding: '20px',
              cursor: 'pointer',
              borderColor: selectedReport === rep.id ? 'var(--navy-800)' : 'var(--border-light)',
              background: selectedReport === rep.id ? 'var(--navy-50)' : 'white'
            }}
          >
            <div style={{ padding: '10px', background: 'var(--navy-100)', color: 'var(--navy-800)', borderRadius: '8px', width: 'fit-content', marginBottom: '12px' }}>
              <FileText size={20} />
            </div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-900)' }}>{rep.title}</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: 1.4 }}>{rep.desc}</p>
          </div>
        ))}
      </div>

      {/* Live Generated Report Document Preview */}
      <div className="card" style={{ padding: '36px', background: 'white', border: '1px solid var(--border-medium)' }}>
        {/* Document Header */}
        <div style={{ borderBottom: '2px solid var(--navy-900)', paddingBottom: '20px', marginBottom: '24px' }}>
          <div className="flex justify-between items-start">
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--navy-600)', letterSpacing: '0.1em' }}>
                GOVERNMENT OF INDIA • ECO-SMART NATIONAL GRID
              </div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--navy-950)', marginTop: '4px' }}>
                OFFICIAL ENVIRONMENTAL AUDIT REPORT
              </h2>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Reporting Entity: <strong>{currentOrg.name}</strong> • Jurisdiction: <strong>{currentOrg.city}, {currentOrg.state}</strong>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span className="badge badge-success" style={{ fontSize: '0.8rem' }}>✓ STATUTORY VERIFIED</span>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>Period: {reportMonth}</div>
              <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>Doc Ref: ES-REP-2026-8842</div>
            </div>
          </div>
        </div>

        {/* Report Content Body */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '8px' }}>
              1. EXECUTIVE SUMMARY & CARBON FOOTPRINT ABATEMENT
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--navy-800)', lineHeight: 1.6 }}>
              During the audited window ({reportMonth}), {currentOrg.name} processed and diverted a certified gross volume of <strong>842,000 kg</strong> of mixed recyclable and organic waste streams away from regional sanitary landfills. This intervention directly displaced <strong>421.2 Tonnes of CO₂ equivalent</strong> greenhouse emissions under verified carbon accounting protocols.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '8px' }}>
              2. AUDITED MASS BALANCE RECOVERY BREAKDOWN
            </h4>
            <table className="data-table" style={{ marginTop: '8px' }}>
              <thead>
                <tr>
                  <th>Stream / Material</th>
                  <th>Collected (kg)</th>
                  <th>Recycled / Recovered</th>
                  <th>Diversion %</th>
                  <th>Net CO₂ Offset (T)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Organic / Bio-CNG Feedstock</td><td>353,640</td><td>342,000</td><td>96.7%</td><td>176.8</td></tr>
                <tr><td>Recyclable Plastics (PET/HDPE)</td><td>151,560</td><td>142,400</td><td>94.0%</td><td>114.2</td></tr>
                <tr><td>Paper & Cardboard</td><td>117,880</td><td>112,000</td><td>95.0%</td><td>58.9</td></tr>
                <tr><td>E-Waste & Batteries</td><td>42,100</td><td>41,600</td><td>98.8%</td><td>42.1</td></tr>
                <tr><td>Glass & Metals</td><td>117,880</td><td>115,000</td><td>97.5%</td><td>29.2</td></tr>
                <tr style={{ background: 'var(--navy-50)', fontWeight: 700 }}>
                  <td>TOTAL AUDITED CONSOLIDATION</td>
                  <td>842,000 kg</td>
                  <td>673,000 kg</td>
                  <td>79.9% Net</td>
                  <td>421.2 T</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '8px' }}>
              3. CITIZEN GRIEVANCE SLA AUDIT
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--navy-800)', lineHeight: 1.6 }}>
              Total citizen grievances registered: <strong>1,360</strong> • Successfully resolved within statutory SLA: <strong>1,284 (94.2%)</strong> • Escalated to higher authority: <strong>14 (1.0%)</strong> • Average resolution response time: <strong>42 minutes</strong>.
            </p>
          </div>

          {/* Signatures & Certification */}
          <div style={{
            marginTop: '32px',
            paddingTop: '20px',
            borderTop: '1px solid var(--border-medium)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            fontSize: '0.8rem'
          }}>
            <div>
              <div style={{ fontWeight: 700 }}>{currentOrg.representative.name}</div>
              <div style={{ color: 'var(--text-secondary)' }}>{currentOrg.representative.designation}</div>
              <div style={{ color: 'var(--text-muted)' }}>Authorized Signatory, {currentOrg.name}</div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 700, color: 'var(--green-700)' }}>✓ ECO-SMART Cryptographic Seal</div>
              <div style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Hash: 9f8a32b1e4c7009a</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
