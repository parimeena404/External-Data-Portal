import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  DEMO_TASKS, DEMO_COMPLAINTS, WASTE_OPERATIONS, PERFORMANCE_METRICS
} from '../data/demoData';
import {
  CheckCircle2, Clock, Award, AlertCircle, ArrowUpRight, TrendingUp,
  MapPin, ShieldCheck, Trash2, ArrowRight, Zap, RefreshCw, BarChart2,
  Users, ChevronRight, Activity, Bell
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

export default function DashboardPage() {
  const { currentOrg, simpleMode } = useApp();
  const navigate = useNavigate();

  const weeklyData = [
    { day: 'Mon', completed: 18, incoming: 22 },
    { day: 'Tue', completed: 24, incoming: 21 },
    { day: 'Wed', completed: 28, incoming: 26 },
    { day: 'Thu', completed: 32, incoming: 30 },
    { day: 'Fri', completed: 35, incoming: 31 },
    { day: 'Sat', completed: 22, incoming: 19 },
    { day: 'Sun', completed: 14, incoming: 12 },
  ];

  const categoryData = [
    { name: 'Waste Overflow', value: 35, color: '#dd6b20' },
    { name: 'Illegal Dumping', value: 25, color: '#e53e3e' },
    { name: 'E-Waste Pickup', value: 20, color: '#3182ce' },
    { name: 'Missed Route', value: 12, color: '#718096' },
    { name: 'Community Drive', value: 8, color: '#1a9a5a' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Banner with Org Details & Verification Status */}
      <div className="card" style={{
        padding: '24px',
        background: 'linear-gradient(135deg, #102a43 0%, #243b53 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '16px',
          position: 'relative',
          zIndex: 2
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Operational Workspace
              </span>
              <span className="badge badge-success flex items-center gap-1">
                <CheckCircle2 size={12} />
                <span>✓ Verified Authority</span>
              </span>
            </div>

            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white', letterSpacing: '-0.01em' }}>
              Welcome back, {currentOrg.name}
            </h1>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '8px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)', flexWrap: 'wrap' }}>
              <span className="flex items-center gap-1">
                <MapPin size={14} style={{ color: 'var(--green-300)' }} />
                <span>Operational Area: {currentOrg.city}, {currentOrg.state} ({currentOrg.coverageAreas?.join(', ') || 'Metropolitan Zone'})</span>
              </span>
              <span>•</span>
              <span>ID: <strong style={{ color: 'white' }}>{currentOrg.registrationId}</strong></span>
              <span>•</span>
              <span>Role: <strong style={{ color: 'white' }}>{currentOrg.typeLabel}</strong></span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => navigate('/tasks')} className="btn btn-sm btn-accent flex items-center gap-1">
              <span>View Active Tasks</span>
              <ArrowRight size={14} />
            </button>
            <button onClick={() => navigate('/eco-smart-connection')} className="btn btn-sm btn-outline" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.3)' }}>
              <span>Live ECO-SMART Stream</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="kpi-grid">
        <div className="kpi-card kpi-navy" onClick={() => navigate('/tasks')} style={{ cursor: 'pointer' }}>
          <div className="flex justify-between items-center">
            <span className="kpi-label">Active Tasks</span>
            <div className="kpi-icon" style={{ background: 'var(--navy-50)', color: 'var(--navy-800)' }}>
              <Clock size={20} />
            </div>
          </div>
          <div className="kpi-value">24</div>
          <div className="kpi-change positive">
            <TrendingUp size={14} />
            <span>8 High Priority / In-Progress</span>
          </div>
        </div>

        <div className="kpi-card kpi-orange" onClick={() => navigate('/complaints')} style={{ cursor: 'pointer' }}>
          <div className="flex justify-between items-center">
            <span className="kpi-label">Pending Requests</span>
            <div className="kpi-icon" style={{ background: 'var(--orange-50)', color: 'var(--orange-600)' }}>
              <AlertCircle size={20} />
            </div>
          </div>
          <div className="kpi-value">6</div>
          <div className="kpi-change negative">
            <span>2 approaching SLA window</span>
          </div>
        </div>

        <div className="kpi-card kpi-green" onClick={() => navigate('/tasks')} style={{ cursor: 'pointer' }}>
          <div className="flex justify-between items-center">
            <span className="kpi-label">Completed Actions</span>
            <div className="kpi-icon" style={{ background: 'var(--green-50)', color: 'var(--green-600)' }}>
              <CheckCircle2 size={20} />
            </div>
          </div>
          <div className="kpi-value">1,284</div>
          <div className="kpi-change positive">
            <TrendingUp size={14} />
            <span>+14% vs previous month</span>
          </div>
        </div>

        <div className="kpi-card kpi-blue" onClick={() => navigate('/impact')} style={{ cursor: 'pointer' }}>
          <div className="flex justify-between items-center">
            <span className="kpi-label">Impact Generated</span>
            <div className="kpi-icon" style={{ background: 'var(--blue-50)', color: 'var(--blue-600)' }}>
              <Zap size={20} />
            </div>
          </div>
          <div className="kpi-value">421.2 T</div>
          <div className="kpi-change positive">
            <span>842,000 kg waste recovered</span>
          </div>
        </div>

        <div className="kpi-card kpi-navy" onClick={() => navigate('/performance')} style={{ cursor: 'pointer' }}>
          <div className="flex justify-between items-center">
            <span className="kpi-label">Response Time</span>
            <div className="kpi-icon" style={{ background: 'var(--navy-50)', color: 'var(--navy-800)' }}>
              <Activity size={20} />
            </div>
          </div>
          <div className="kpi-value">42 min</div>
          <div className="kpi-change positive">
            <span>18 min faster than national SLA</span>
          </div>
        </div>

        <div className="kpi-card kpi-green" onClick={() => navigate('/performance')} style={{ cursor: 'pointer' }}>
          <div className="flex justify-between items-center">
            <span className="kpi-label">Performance Rating</span>
            <div className="kpi-icon" style={{ background: 'var(--green-50)', color: 'var(--green-600)' }}>
              <Award size={20} />
            </div>
          </div>
          <div className="kpi-value">92.4 / 100</div>
          <div className="kpi-change positive">
            <span>Tier-1 Platinum Status</span>
          </div>
        </div>
      </div>

      {/* Main Charts & Quick Action Center */}
      <div className="content-grid content-grid-23">
        {/* Left: Task Throughput & Resolution Analytics */}
        <div className="card" style={{ padding: '24px' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '20px' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Task Execution & Resolution Velocity</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Daily citizen reports received vs verified resolution actions</p>
            </div>
            <button onClick={() => navigate('/tasks')} className="btn btn-sm btn-outline flex items-center gap-1">
              <span>Task Ledger</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div style={{ width: '100%', height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
                <XAxis dataKey="day" stroke="var(--text-secondary)" fontSize={12} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: '#102a43', color: 'white', borderRadius: '8px', border: 'none' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="incoming" name="Citizen Reports" fill="#90cdf4" radius={[4, 4, 0, 0]} />
                <Bar dataKey="completed" name="Actions Resolved" fill="#1a9a5a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Category Distribution */}
        <div className="card" style={{ padding: '24px' }}>
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Complaints by Category</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Real-time workload distribution</p>
          </div>

          <div style={{ width: '100%', height: '200px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
            {categoryData.map((cat, i) => (
              <div key={i} className="flex justify-between items-center" style={{ fontSize: '0.8rem' }}>
                <span className="flex items-center gap-2">
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: cat.color }} />
                  <span>{cat.name}</span>
                </span>
                <span style={{ fontWeight: 600 }}>{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Real-time Task Stream */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Incoming Tasks from ECO-SMART Citizen Network</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Direct feed from user mobile app & smart IoT camera detections
            </p>
          </div>
          <button onClick={() => navigate('/tasks')} className="btn btn-sm btn-primary">
            Universal Task Center
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Task ID</th>
                <th>Category</th>
                <th>Location</th>
                <th>Priority</th>
                <th>AI Classification</th>
                <th>Assigned Unit</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_TASKS.slice(0, 5).map(task => (
                <tr key={task.id}>
                  <td><strong>{task.id}</strong></td>
                  <td>{task.category}</td>
                  <td>{task.location}</td>
                  <td>
                    <span className={`badge badge-${task.priority === 'critical' ? 'danger' : task.priority === 'high' ? 'warning' : 'info'}`}>
                      {task.priority.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: '0.8rem', color: 'var(--navy-700)', fontWeight: 500 }}>
                      🤖 {task.aiClassification}
                    </span>
                  </td>
                  <td>{task.assignedTeam}</td>
                  <td>
                    <span className={`badge badge-${task.status === 'completed' ? 'success' : task.status === 'in_progress' ? 'warning' : 'navy'}`}>
                      {task.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <button onClick={() => navigate('/tasks')} className="btn btn-sm btn-outline">
                      Review
                    </button>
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
