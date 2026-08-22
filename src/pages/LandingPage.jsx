import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ORGANIZATION_TYPES } from '../data/demoData';
import {
  ArrowRight, ShieldCheck, Activity, Globe, Users, Database,
  CheckCircle2, Sparkles, Building2, Leaf, ArrowUpRight, Award,
  Cpu, FileCheck, Layers, ChevronRight, ExternalLink
} from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [selectedType, setSelectedType] = useState(null);

  const handleQuickEnter = () => {
    login();
    navigate('/dashboard');
  };

  const handleOrgSelect = (orgType) => {
    navigate(`/onboarding?type=${orgType.id}`);
  };

  const ecosystemFlow = [
    { label: 'Citizens', desc: 'Report waste, issues & eco-actions', icon: '👥', color: '#3182ce' },
    { label: 'Government Authorities', desc: 'Policy oversight & state regulation', icon: '🏛️', color: '#243b53' },
    { label: 'Municipalities / ULBs', desc: 'Ground-level execution & complaints', icon: '🏙️', color: '#2c5282' },
    { label: 'Waste & Logistics', desc: 'Rapid collection & transport network', icon: '🚛', color: '#c05621' },
    { label: 'Recycling Facilities', desc: 'Material recovery & circular economy', icon: '♻️', color: '#148a4e' },
    { label: 'NGOs & CSR Partners', desc: 'Community drives & sustainability capital', icon: '🌱', color: '#38b271' },
    { label: 'Research & AI', desc: 'Environmental datasets & predictive models', icon: '🔬', color: '#627d98' }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', color: 'var(--navy-900)' }}>
      {/* Top Portal Banner */}
      <div className="return-bar">
        <a href="https://eco-smart.in" className="return-bar-link" target="_blank" rel="noopener noreferrer">
          <span>← Return to ECO-SMART Citizen Website</span>
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem' }}>NATIONAL ENVIRONMENTAL COORDINATION INFRASTRUCTURE</span>
          <a href="https://eco-smart.in" className="return-bar-link" target="_blank" rel="noopener noreferrer">
            <ExternalLink size={12} />
            <span>Citizen Portal</span>
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="landing-hero">
        <div className="landing-nav">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="sidebar-brand-icon">
              <Leaf size={20} />
            </div>
            <div>
              <div style={{ color: 'white', fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>ECO-SMART</div>
              <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Authority & Partner Portal</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Link to="/eco-smart-connection" style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.875rem', fontWeight: 500 }}>
              How It Works
            </Link>
            <Link to="/organization-map" style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.875rem', fontWeight: 500 }}>
              Ecosystem Map
            </Link>
            <button onClick={handleQuickEnter} className="btn btn-sm btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>
              Demo Login (Indore MC)
            </button>
            <button onClick={() => navigate('/onboarding')} className="btn btn-sm btn-accent">
              Register Organization
            </button>
          </div>
        </div>

        <div className="landing-hero-content animate-fade-in-up">
          <div className="landing-hero-badge">
            <ShieldCheck size={16} style={{ color: 'var(--green-400)' }} />
            <span>Official Institutional Gateway • Republic of India Environmental Grid</span>
          </div>

          <h1 className="landing-hero-title">
            One Ecosystem.<br />
            <span>Every Environmental Stakeholder.</span>
          </h1>

          <p className="landing-hero-subtitle">
            Connect authorities, municipalities, recycling networks, NGOs, researchers, and enterprise CSR into a unified digital operating infrastructure to turn sustainability challenges into coordinated, verified action.
          </p>

          <div className="landing-hero-ctas">
            <button onClick={handleQuickEnter} className="btn-hero-primary flex items-center gap-2">
              <span>Enter Portal</span>
              <ArrowRight size={18} />
            </button>
            <button onClick={() => navigate('/onboarding')} className="btn-hero-secondary flex items-center gap-2">
              <Building2 size={18} />
              <span>Register Organization</span>
            </button>
            <button onClick={() => {
              const el = document.getElementById('org-directory');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }} className="btn-hero-outline flex items-center gap-2">
              <Globe size={18} />
              <span>Explore Ecosystem</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginTop: '64px',
            background: 'rgba(255,255,255,0.06)',
            padding: '24px',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.12)',
            backdropFilter: 'blur(10px)'
          }}>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--green-300)' }}>1,480+</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Verified Organizations</div>
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#90cdf4' }}>14.2M kg</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Waste Processed & Traced</div>
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--green-300)' }}>94.2%</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>SLA Complaint Resolution</div>
            </div>
            <div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#feebc8' }}>528 Cities</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Integrated Coverage</div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Ecosystem Visualization */}
      <section style={{ padding: '80px 24px', background: '#0a1929', color: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div className="badge badge-info" style={{ marginBottom: '12px' }}>INTERCONNECTED ARCHITECTURE</div>
            <h2 style={{ fontSize: '2.2rem', color: 'white', fontWeight: 800 }}>National Environmental Coordination Grid</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '640px', margin: '8px auto 0' }}>
              Real-time synchronization between public reports, municipal action, private recyclers, and regulatory bodies.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', position: 'relative' }}>
            {ecosystemFlow.map((node, index) => (
              <div
                key={index}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  padding: '24px',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{
                  position: 'absolute', top: '12px', right: '12px',
                  fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', fontWeight: 700
                }}>
                  NODE 0{index + 1}
                </div>
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{node.icon}</div>
                <h3 style={{ fontSize: '1.1rem', color: 'white', fontWeight: 700, marginBottom: '6px' }}>{node.label}</h3>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5 }}>{node.desc}</p>
                <div style={{
                  marginTop: '16px', display: 'flex', alignItems: 'center', gap: '8px',
                  fontSize: '0.75rem', color: node.color, fontWeight: 600
                }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: node.color }} />
                  <span>Real-time Active Channel</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/eco-smart-connection" className="btn btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.2)' }}>
              <span>View Full System Protocol & Flow Lifecycle</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Multi-Organization Entry Cards */}
      <section id="org-directory" className="landing-section">
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <div className="badge badge-navy" style={{ marginBottom: '8px' }}>ORGANIZATION ONBOARDING</div>
          <h2 className="landing-section-title">Who are you?</h2>
          <p className="landing-section-subtitle">
            ECO-SMART is custom-tailored to your organizational mandate. Select your entity type to begin tailored onboarding or login.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '20px'
        }}>
          {ORGANIZATION_TYPES.map((org) => (
            <div
              key={org.id}
              className="org-card"
              onClick={() => handleOrgSelect(org)}
              style={{
                borderColor: selectedType === org.id ? 'var(--navy-700)' : 'var(--border-light)',
                boxShadow: selectedType === org.id ? 'var(--shadow-lg)' : 'var(--shadow-sm)'
              }}
            >
              <div className="org-card-icon" style={{ background: 'var(--navy-50)' }}>
                {org.icon}
              </div>
              <h3 className="org-card-title">{org.label}</h3>
              <p className="org-card-desc">{org.desc}</p>
              <div style={{
                marginTop: 'auto', paddingTop: '12px', display: 'flex',
                alignItems: 'center', gap: '6px', fontSize: '0.8rem',
                fontWeight: 600, color: 'var(--navy-700)'
              }}>
                <span>Register / Enter</span>
                <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Three Pillars: Operate, Connect, Intelligence */}
      <section style={{ background: '#ffffff', padding: '80px 24px', borderTop: '1px solid var(--border-light)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--navy-900)' }}>
              Built as Infrastructure, Not Just an Admin Dashboard
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '640px', margin: '12px auto 0' }}>
              Designed around three core capabilities powering environmental operations across India.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
            <div className="card" style={{ padding: '32px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '10px',
                background: 'var(--navy-100)', color: 'var(--navy-800)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px'
              }}>
                <Cpu size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '12px' }}>1. OPERATE</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px' }}>
                Receive citizen complaints and pickup requests, dispatch vehicles, manage field teams, track GPS routes, and upload verifiable photographic proof of action.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--navy-800)' }}>
                <li className="flex items-center gap-2">✓ Smart AI Task Dispatching</li>
                <li className="flex items-center gap-2">✓ Dynamic SLA & Escalation Ladder</li>
                <li className="flex items-center gap-2">✓ Multi-role verification protocols</li>
              </ul>
            </div>

            <div className="card" style={{ padding: '32px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '10px',
                background: 'var(--green-100)', color: 'var(--green-700)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px'
              }}>
                <Users size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '12px' }}>2. CONNECT</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px' }}>
                Discover vetted partner organizations across districts. Municipalities partner with certified recyclers, CSR funders team up with grassroot NGOs, and schools collaborate on awareness.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--navy-800)' }}>
                <li className="flex items-center gap-2">✓ Directory of Verified Recyclers & NGOs</li>
                <li className="flex items-center gap-2">✓ Institutional Collaboration Workflows</li>
                <li className="flex items-center gap-2">✓ Trust Badges & Verified Credibility</li>
              </ul>
            </div>

            <div className="card" style={{ padding: '32px' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '10px',
                background: 'var(--blue-100)', color: 'var(--blue-700)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px'
              }}>
                <Database size={24} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '12px' }}>3. INTELLIGENCE</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px' }}>
                Synthesize Census datasets, live AQI telemetry, waste generation metrics, CO₂ impact analytics, and GIS risk maps with predictive anomaly alerts.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--navy-800)' }}>
                <li className="flex items-center gap-2">✓ Multi-Layer GIS Environmental Map</li>
                <li className="flex items-center gap-2">✓ AI Hotspot & Spoilage Predictions</li>
                <li className="flex items-center gap-2">✓ Automated Impact & CSR PDF Reports</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: 'var(--navy-950)', color: 'white', padding: '60px 24px 30px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div className="sidebar-brand-icon" style={{ width: '30px', height: '30px' }}>
                  <Leaf size={16} />
                </div>
                <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>ECO-SMART</span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', lineHeight: 1.6 }}>
                National digital infrastructure connecting citizens, local bodies, recyclers, and authorities for measurable environmental regeneration.
              </p>
            </div>

            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '16px', color: 'rgba(255,255,255,0.9)' }}>OPERATIONS</div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
                <li><Link to="/tasks" style={{ color: 'inherit' }}>Universal Task Center</Link></li>
                <li><Link to="/complaints" style={{ color: 'inherit' }}>Municipal Complaints</Link></li>
                <li><Link to="/waste-operations" style={{ color: 'inherit' }}>Waste & Recycling Ops</Link></li>
                <li><Link to="/escalations" style={{ color: 'inherit' }}>Escalations & SLA</Link></li>
              </ul>
            </div>

            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '16px', color: 'rgba(255,255,255,0.9)' }}>ECOSYSTEM & DATA</div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
                <li><Link to="/organization-map" style={{ color: 'inherit' }}>Ecosystem Map</Link></li>
                <li><Link to="/partner-discovery" style={{ color: 'inherit' }}>Find Partners</Link></li>
                <li><Link to="/environmental-intelligence" style={{ color: 'inherit' }}>Environmental Data Grid</Link></li>
                <li><Link to="/ai-intelligence" style={{ color: 'inherit' }}>AI Insights Center</Link></li>
              </ul>
            </div>

            <div>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '16px', color: 'rgba(255,255,255,0.9)' }}>INTEGRATION</div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
                <li><Link to="/api-integration" style={{ color: 'inherit' }}>REST APIs & Webhooks</Link></li>
                <li><Link to="/eco-smart-connection" style={{ color: 'inherit' }}>Citizen Platform Bridge</Link></li>
                <li><Link to="/command-center" style={{ color: 'inherit' }}>National Command Center</Link></li>
                <li><Link to="/onboarding" style={{ color: 'inherit' }}>Register Entity</Link></li>
              </ul>
            </div>
          </div>

          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.75rem',
            color: 'rgba(255,255,255,0.5)',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <div>© 2026 ECO-SMART National Authority & Partner Infrastructure. All rights reserved.</div>
            <div style={{ display: 'flex', gap: '20px' }}>
              <a href="https://eco-smart.in" style={{ color: 'inherit' }} target="_blank" rel="noopener noreferrer">Citizen Website</a>
              <span>•</span>
              <Link to="/api-integration" style={{ color: 'inherit' }}>Open Data Policy</Link>
              <span>•</span>
              <Link to="/command-center" style={{ color: 'inherit' }}>Authority Gateway</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
