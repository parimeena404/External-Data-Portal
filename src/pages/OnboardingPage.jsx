import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ORGANIZATION_TYPES, INDIAN_STATES, CAPABILITIES } from '../data/demoData';
import {
  CheckCircle2, ArrowRight, ArrowLeft, Building2, MapPin,
  Shield, Upload, FileText, Check, AlertCircle, Sparkles
} from 'lucide-react';

export default function OnboardingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login, setCurrentOrg } = useApp();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    orgType: searchParams.get('type') || 'municipality',
    orgName: '',
    registrationId: '',
    state: 'Madhya Pradesh',
    district: 'Indore',
    city: 'Indore',
    address: '',
    website: '',
    officialEmail: '',
    contactNumber: '',
    repName: '',
    repDesignation: '',
    repEmail: '',
    repContact: '',
    selectedStates: ['Madhya Pradesh'],
    selectedDistricts: ['Indore', 'Ujjain'],
    selectedCities: ['Indore'],
    municipalZones: ['Zone 1', 'Zone 2', 'Zone 4'],
    capabilities: ['Waste Collection', 'Complaint Resolution', 'Environmental Monitoring'],
    submittedDocs: false,
    verificationStatus: 'verified' // verified or pending
  });

  useEffect(() => {
    const typeParam = searchParams.get('type');
    if (typeParam) {
      setFormData(prev => ({ ...prev, orgType: typeParam }));
    }
  }, [searchParams]);

  const handleNext = () => {
    if (step < 6) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleCapabilityToggle = (cap) => {
    setFormData(prev => {
      const exists = prev.capabilities.includes(cap);
      return {
        ...prev,
        capabilities: exists
          ? prev.capabilities.filter(c => c !== cap)
          : [...prev.capabilities, cap]
      };
    });
  };

  const handleComplete = () => {
    const createdOrg = {
      id: `ORG-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      name: formData.orgName || 'Bhopal Municipal Environmental Wing',
      type: formData.orgType,
      typeLabel: ORGANIZATION_TYPES.find(t => t.id === formData.orgType)?.label || 'Organization',
      email: formData.officialEmail || 'operations@bhopal-ecogrid.org',
      phone: formData.contactNumber || '+91-755-2489000',
      website: formData.website || 'https://ecogrid.mp.gov.in',
      state: formData.state,
      district: formData.district,
      city: formData.city,
      address: formData.address || 'Civil Lines, Environment Complex',
      registrationId: formData.registrationId || 'ULB/2026/MP-098',
      verified: true,
      verifiedDate: new Date().toISOString().split('T')[0],
      badges: ['verified', 'environmental_partner', 'active_partner'],
      representative: {
        name: formData.repName || 'Dr. Ananya Saxena',
        designation: formData.repDesignation || 'Chief Environmental Officer',
        email: formData.repEmail || 'asaxena@ecogrid.mp.gov.in',
        phone: formData.repContact || '+91-98260-12345'
      },
      capabilities: formData.capabilities,
      coverageAreas: formData.selectedCities,
      performanceScore: 94.0,
      joinedDate: new Date().toISOString().split('T')[0]
    };

    setCurrentOrg(createdOrg);
    login(createdOrg);
    navigate('/dashboard');
  };

  const stepsList = [
    'Organization Type',
    'Entity Details',
    'Authorized Representative',
    'Areas of Operation',
    'Capabilities',
    'Trust Verification'
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', padding: '32px 16px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Top return link */}
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={() => navigate('/')} className="btn btn-sm btn-outline flex items-center gap-2">
            <ArrowLeft size={16} />
            <span>Back to Portal Home</span>
          </button>
          <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            Institutional Registration Gateway
          </span>
        </div>

        {/* Wizard Card */}
        <div className="card" style={{ padding: '32px' }}>
          {/* Header */}
          <div style={{ marginBottom: '32px', textAlign: 'center' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--navy-900)' }}>
              Join ECO-SMART National Grid
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '6px' }}>
              Register your organization to coordinate environmental tasks, publish data, and collaborate.
            </p>
          </div>

          {/* Stepper indicator */}
          <div className="onboarding-steps" style={{ justifyContent: 'center' }}>
            {stepsList.map((s, idx) => (
              <React.Fragment key={idx}>
                <div className={`onboarding-step ${step === idx + 1 ? 'active' : ''} ${step > idx + 1 ? 'completed' : ''}`}>
                  <div className="onboarding-step-number">
                    {step > idx + 1 ? <Check size={14} /> : idx + 1}
                  </div>
                  <span className="hidden-mobile">{s}</span>
                </div>
                {idx < stepsList.length - 1 && <div className="onboarding-step-connector" />}
              </React.Fragment>
            ))}
          </div>

          {/* Step 1: Org Type */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '16px' }}>Step 1: Select Organization Type</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '12px' }}>
                {ORGANIZATION_TYPES.map(type => (
                  <div
                    key={type.id}
                    onClick={() => setFormData({ ...formData, orgType: type.id })}
                    style={{
                      padding: '16px',
                      borderRadius: '8px',
                      border: formData.orgType === type.id ? '2px solid var(--navy-800)' : '1px solid var(--border-medium)',
                      background: formData.orgType === type.id ? 'var(--navy-50)' : 'white',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      transition: 'all 0.2s'
                    }}
                  >
                    <span style={{ fontSize: '1.5rem' }}>{type.icon}</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--navy-900)' }}>{type.label}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{type.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Org Details */}
          {step === 2 && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Step 2: Organization Details</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Organization Legal Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Bhopal Municipal Corporation"
                    value={formData.orgName}
                    onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Govt. / Registration ID *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. CIN / ULB / NGO DARPAN ID"
                    value={formData.registrationId}
                    onChange={(e) => setFormData({ ...formData, registrationId: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">State *</label>
                  <select
                    className="form-select"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  >
                    {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">District / City *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Bhopal"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value, district: e.target.value })}
                  />
                </div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Registered Office Address</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Street, locality, postal code"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Official Email ID *</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="contact@org.gov.in"
                    value={formData.officialEmail}
                    onChange={(e) => setFormData({ ...formData, officialEmail: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Official Phone / Hotline</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="+91-"
                    value={formData.contactNumber}
                    onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  />
                </div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label className="form-label">Official Website URL</label>
                  <input
                    type="url"
                    className="form-input"
                    placeholder="https://..."
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Authorized Representative */}
          {step === 3 && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Step 3: Authorized Nodal Officer / Representative</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Representative Full Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Dr. Ananya Saxena"
                    value={formData.repName}
                    onChange={(e) => setFormData({ ...formData, repName: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Designation / Role *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Municipal Commissioner / CSR Head"
                    value={formData.repDesignation}
                    onChange={(e) => setFormData({ ...formData, repDesignation: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Official Rep Email *</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="officer@org.gov.in"
                    value={formData.repEmail}
                    onChange={(e) => setFormData({ ...formData, repEmail: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Direct Contact Number *</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="+91-9876543210"
                    value={formData.repContact}
                    onChange={(e) => setFormData({ ...formData, repContact: e.target.value })}
                  />
                </div>
              </div>
              <div style={{ background: 'var(--navy-50)', padding: '16px', borderRadius: '8px', border: '1px solid var(--navy-200)', marginTop: '8px' }}>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <Shield size={20} style={{ color: 'var(--navy-700)', flexShrink: 0 }} />
                  <div style={{ fontSize: '0.8125rem', color: 'var(--navy-800)' }}>
                    <strong>Institutional Verification Notice:</strong> The authorized representative will hold primary administrative access and can delegate sub-roles to operations managers, field teams, and data scientists.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Areas of Operation */}
          {step === 4 && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Step 4: Operational Jurisdiction & Coverage</h2>
              <div className="form-group">
                <label className="form-label">Primary States Covered</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['Madhya Pradesh', 'Maharashtra', 'Gujarat', 'Delhi NCR', 'Rajasthan', 'Karnataka'].map(st => (
                    <span key={st} className="badge badge-navy" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
                      {st}
                    </span>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Districts & Cities of Operation (Comma separated)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Bhopal, Sehore, Raisen, Vidisha"
                  defaultValue="Bhopal, Indore, Ujjain, Dewas"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Municipal Zones / Wards Covered</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Zone 1 through 14, Ward 1-85"
                  defaultValue="All 14 Municipal Zones (Zone 1 - Zone 14)"
                />
              </div>
            </div>
          )}

          {/* Step 5: Capabilities */}
          {step === 5 && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Step 5: Operational Capabilities & Mandates</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Select all activities your organization is equipped and authorized to execute on the ECO-SMART grid:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
                {CAPABILITIES.map(cap => {
                  const checked = formData.capabilities.includes(cap);
                  return (
                    <div
                      key={cap}
                      onClick={() => handleCapabilityToggle(cap)}
                      style={{
                        padding: '12px 16px',
                        borderRadius: '8px',
                        border: checked ? '1.5px solid var(--green-600)' : '1px solid var(--border-medium)',
                        background: checked ? 'var(--green-50)' : 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '0.875rem',
                        fontWeight: checked ? 600 : 400,
                        color: checked ? 'var(--green-800)' : 'var(--text-primary)',
                        transition: 'all 0.2s'
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => {}}
                        style={{ accentColor: 'var(--green-600)' }}
                      />
                      <span>{cap}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 6: Verification */}
          {step === 6 && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Step 6: Trust & Verification Readiness</h2>
              
              <div style={{
                background: 'var(--green-50)',
                border: '1.5px solid var(--green-300)',
                borderRadius: '12px',
                padding: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px'
              }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '50%',
                  background: 'var(--green-500)', color: 'white',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <CheckCircle2 size={28} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--green-900)' }}>
                    Instant Demo Verification Active
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--green-700)', marginTop: '2px' }}>
                    Status: <span className="badge badge-success">✓ Verified Organization</span>. Your organization is ready to receive live tasks, connect telemetry, and issue official resolution certificates.
                  </div>
                </div>
              </div>

              <div className="card" style={{ padding: '20px', background: 'var(--grey-50)' }}>
                <h4 style={{ fontSize: '0.9rem', marginBottom: '12px' }}>Verification Framework Artifacts</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem' }}>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2"><FileText size={16} /> Official Authorization Letter</span>
                    <span className="badge badge-success">Pre-verified</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2"><Building2 size={16} /> GST / Registration Certificate</span>
                    <span className="badge badge-success">Validated</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2"><Shield size={16} /> Nodal Officer Identity Confirmation</span>
                    <span className="badge badge-success">Confirmed</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '32px',
            paddingTop: '20px',
            borderTop: '1px solid var(--border-light)'
          }}>
            {step > 1 ? (
              <button onClick={handlePrev} className="btn btn-outline flex items-center gap-2">
                <ArrowLeft size={16} />
                <span>Previous Step</span>
              </button>
            ) : <div />}

            {step < 6 ? (
              <button onClick={handleNext} className="btn btn-primary flex items-center gap-2">
                <span>Continue</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button onClick={handleComplete} className="btn btn-accent flex items-center gap-2">
                <Sparkles size={16} />
                <span>Complete Registration & Open Dashboard</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
