import React, { useState } from 'react';
import { DEMO_DATASETS } from '../data/demoData';
import {
  Database, Upload, Plus, FileText, CheckCircle2, Globe,
  FileSpreadsheet, Zap, Code, ShieldCheck, Download, Filter, Search, X
} from 'lucide-react';

export default function DataContributionPage() {
  const [datasets, setDatasets] = useState(DEMO_DATASETS);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadMethod, setUploadMethod] = useState('csv'); // csv, excel, api, manual
  const [datasetName, setDatasetName] = useState('');
  const [datasetType, setDatasetType] = useState('AQI');
  const [datasetCoverage, setDatasetCoverage] = useState('Indore City');
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const dataTypes = [
    'AQI', 'Waste', 'Recycling', 'CO₂ Emissions', 'Population',
    'Environmental Monitoring', 'Water Quality', 'Energy', 'Biodiversity', 'Research', 'Other'
  ];

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    const newEntry = {
      id: `DS-00${datasets.length + 1}`,
      name: datasetName || 'Urban Air & Ambient Noise Telemetry',
      provider: 'Indore Municipal Corporation',
      providerType: 'government',
      type: datasetType,
      coverage: datasetCoverage,
      records: Math.floor(10000 + Math.random() * 50000),
      lastUpdated: new Date().toISOString(),
      verificationStatus: 'verified',
      format: uploadMethod.toUpperCase()
    };
    setDatasets([newEntry, ...datasets]);
    setUploadSuccess(true);
    setTimeout(() => {
      setUploadSuccess(false);
      setShowUploadModal(false);
      setDatasetName('');
    }, 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Environmental Data Contribution Center</h1>
          <p className="page-subtitle">
            Ingest scientific datasets, IoT sensor feeds, waste weighbridge logs, and municipal GIS records into the national repository.
          </p>
        </div>

        <div className="page-header-actions">
          <button onClick={() => setShowUploadModal(true)} className="btn btn-sm btn-accent flex items-center gap-1">
            <Plus size={16} />
            <span>Contribute New Dataset</span>
          </button>
        </div>
      </div>

      {/* Contribution Gateways Banner */}
      <div className="content-grid content-grid-4">
        <div className="card" style={{ padding: '20px', cursor: 'pointer' }} onClick={() => { setUploadMethod('csv'); setShowUploadModal(true); }}>
          <div style={{ padding: '10px', background: 'var(--navy-50)', color: 'var(--navy-800)', borderRadius: '8px', width: 'fit-content', marginBottom: '12px' }}>
            <FileText size={20} />
          </div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Upload CSV Dataset</h4>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Bulk upload tabular time-series environmental logs</p>
        </div>

        <div className="card" style={{ padding: '20px', cursor: 'pointer' }} onClick={() => { setUploadMethod('excel'); setShowUploadModal(true); }}>
          <div style={{ padding: '10px', background: 'var(--green-50)', color: 'var(--green-700)', borderRadius: '8px', width: 'fit-content', marginBottom: '12px' }}>
            <FileSpreadsheet size={20} />
          </div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Upload Excel File</h4>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Multi-sheet audited waste and carbon reports</p>
        </div>

        <div className="card" style={{ padding: '20px', cursor: 'pointer' }} onClick={() => { setUploadMethod('api'); setShowUploadModal(true); }}>
          <div style={{ padding: '10px', background: 'var(--blue-50)', color: 'var(--blue-700)', borderRadius: '8px', width: 'fit-content', marginBottom: '12px' }}>
            <Zap size={20} />
          </div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Live API Telemetry</h4>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Connect continuous IoT AQI, water, or sensor feeds</p>
        </div>

        <div className="card" style={{ padding: '20px', cursor: 'pointer' }} onClick={() => { setUploadMethod('manual'); setShowUploadModal(true); }}>
          <div style={{ padding: '10px', background: 'var(--orange-50)', color: 'var(--orange-700)', borderRadius: '8px', width: 'fit-content', marginBottom: '12px' }}>
            <Database size={20} />
          </div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Manual Form Entry</h4>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Submit targeted spot readings and audit observations</p>
        </div>
      </div>

      {/* Dataset Catalog Table */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Contributed National Datasets & Catalogs</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Public and authenticated datasets feeding into ECO-SMART AI
            </p>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Dataset ID</th>
                <th>Dataset Name & Domain</th>
                <th>Contributing Stakeholder</th>
                <th>Jurisdiction</th>
                <th>Record Count</th>
                <th>Format</th>
                <th>Verification State</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {datasets.map(ds => (
                <tr key={ds.id}>
                  <td><strong>{ds.id}</strong></td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--navy-900)' }}>{ds.name}</div>
                    <span className="badge badge-navy" style={{ fontSize: '0.7rem' }}>{ds.type}</span>
                  </td>
                  <td>
                    <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>{ds.provider}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Updated {new Date(ds.lastUpdated).toLocaleDateString()}</div>
                  </td>
                  <td>{ds.coverage}</td>
                  <td><strong>{ds.records.toLocaleString()} rows</strong></td>
                  <td><span className="badge badge-neutral">{ds.format}</span></td>
                  <td>
                    <span className="badge badge-success flex items-center gap-1">
                      <CheckCircle2 size={10} />
                      <span>{ds.verificationStatus === 'verified' ? 'Verified Government Data' : 'Validated Partner Data'}</span>
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-outline flex items-center gap-1">
                      <Download size={12} />
                      <span>Export</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="modal" style={{ maxWidth: '580px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Contribute Environmental Dataset</h3>
              <button onClick={() => setShowUploadModal(false)} className="btn-icon btn-ghost"><X size={18} /></button>
            </div>

            <form onSubmit={handleUploadSubmit}>
              <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {uploadSuccess ? (
                  <div style={{ textAlign: 'center', padding: '32px', color: 'var(--green-600)' }}>
                    <CheckCircle2 size={48} style={{ margin: '0 auto 12px' }} />
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Dataset Successfully Ingested!</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      Ingestion pipeline parsed schemas and updated the national AI intelligence layer.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="form-group">
                      <label className="form-label">Dataset Name *</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Ward 12 Ambient AQI Readings (August 2026)"
                        value={datasetName}
                        onChange={(e) => setDatasetName(e.target.value)}
                        required
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <div className="form-group">
                        <label className="form-label">Data Domain / Type</label>
                        <select className="form-select" value={datasetType} onChange={(e) => setDatasetType(e.target.value)}>
                          {dataTypes.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Coverage Region</label>
                        <input
                          type="text"
                          className="form-input"
                          value={datasetCoverage}
                          onChange={(e) => setDatasetCoverage(e.target.value)}
                        />
                      </div>
                    </div>

                    <div style={{
                      border: '2px dashed var(--border-medium)',
                      padding: '24px',
                      borderRadius: '8px',
                      textAlign: 'center',
                      background: 'var(--grey-50)',
                      cursor: 'pointer'
                    }}>
                      <Upload size={32} style={{ color: 'var(--navy-600)', margin: '0 auto 8px' }} />
                      <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>
                        Drag & Drop CSV / XLSX / JSON Payload
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Max file size: 50MB. Formats: .csv, .xlsx, .geojson
                      </div>
                    </div>
                  </>
                )}
              </div>

              {!uploadSuccess && (
                <div className="modal-footer">
                  <button type="button" onClick={() => setShowUploadModal(false)} className="btn btn-outline">Cancel</button>
                  <button type="submit" className="btn btn-primary">Ingest into ECO-SMART Grid</button>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
