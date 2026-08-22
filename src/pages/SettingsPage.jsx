import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ROLES } from '../data/demoData';
import {
  Settings, Users, Shield, Lock, Bell, Moon, Sun,
  CheckCircle2, Sliders, ToggleLeft, ToggleRight, Building2, UserPlus
} from 'lucide-react';

export default function SettingsPage() {
  const { simpleMode, setSimpleMode, userRole, setUserRole, currentOrg } = useApp();

  const [teamMembers, setTeamMembers] = useState([
    { name: 'Shri Rajesh Kumar Sharma', email: 'commissioner@imc.gov.in', role: 'Municipal Officer', status: 'Active' },
    { name: 'Dr. Vivek Jain', email: 'vjain@imc.gov.in', role: 'Operations Manager', status: 'Active' },
    { name: 'Pooja Chouhan', email: 'pchouhan@imc.gov.in', role: 'Data Manager', status: 'Active' },
    { name: 'Rameshwar Patidar', email: 'rpatidar@imc.gov.in', role: 'Field Worker', status: 'Active' },
  ]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Platform Settings & Access Management</h1>
          <p className="page-subtitle">
            Configure operational modes, role-based security permissions, and team member accounts.
          </p>
        </div>
      </div>

      {/* Mode Selection Card: Simple vs Enterprise */}
      <div className="card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '8px' }}>
          Operational Platform Mode
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>
          Tailor interface complexity to your organization size. Small NGOs and community recyclers can enable Simple Mode for a clean, task-first workflow.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          <div
            onClick={() => setSimpleMode(false)}
            style={{
              padding: '20px',
              borderRadius: '10px',
              border: !simpleMode ? '2px solid var(--navy-800)' : '1px solid var(--border-medium)',
              background: !simpleMode ? 'var(--navy-50)' : 'white',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <div className="flex justify-between items-center">
              <h4 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--navy-900)' }}>Enterprise / Government Mode</h4>
              {!simpleMode && <CheckCircle2 size={18} style={{ color: 'var(--navy-800)' }} />}
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
              Full access to GIS layers, AI neural insights, mass balance MRF analytics, webhooks, multi-user roles, and statutory reporting.
            </p>
          </div>

          <div
            onClick={() => setSimpleMode(true)}
            style={{
              padding: '20px',
              borderRadius: '10px',
              border: simpleMode ? '2px solid var(--green-600)' : '1px solid var(--border-medium)',
              background: simpleMode ? 'var(--green-50)' : 'white',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <div className="flex justify-between items-center">
              <h4 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--green-900)' }}>Simple Mode (Small Org / NGO)</h4>
              {simpleMode && <CheckCircle2 size={18} style={{ color: 'var(--green-600)' }} />}
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--green-800)', marginTop: '6px' }}>
              Streamlined essentials: View incoming tasks, update progress, upload photo proof, submit data, and view impact without enterprise overhead.
            </p>
          </div>
        </div>
      </div>

      {/* Role-Based Access Simulation */}
      <div className="card" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--navy-900)', marginBottom: '8px' }}>
          Active Session Role Simulator
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
          Switch user role to preview permissions for different personnel:
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {ROLES.map(role => (
            <button
              key={role}
              onClick={() => setUserRole(role)}
              className={`filter-chip ${userRole === role ? 'active' : ''}`}
            >
              <span>👤 {role}</span>
              {userRole === role && <span style={{ fontSize: '0.7rem', fontWeight: 700 }}> (ACTIVE)</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Multi-User Team Roster */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Authorized Team Members & Roles</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Manage delegate credentials for {currentOrg.name}
            </p>
          </div>
          <button className="btn btn-sm btn-primary flex items-center gap-1">
            <UserPlus size={14} />
            <span>Invite Team Member</span>
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Officer / Name</th>
                <th>Official Email</th>
                <th>Assigned Role</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((tm, i) => (
                <tr key={i}>
                  <td><strong>{tm.name}</strong></td>
                  <td>{tm.email}</td>
                  <td><span className="badge badge-navy">{tm.role}</span></td>
                  <td><span className="badge badge-success">{tm.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline">Edit Access</button>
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
