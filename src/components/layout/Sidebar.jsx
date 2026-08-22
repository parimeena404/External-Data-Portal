import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard, ClipboardList, AlertTriangle, Trash2, Map, Users,
  Handshake, Database, Brain, BarChart3, Award, Bell, ShieldAlert,
  FileText, Building2, Settings, Globe, Zap, ChevronLeft, ChevronRight,
  Leaf, ArrowLeft, ExternalLink, Network, TrendingUp, MapPin, Shield
} from 'lucide-react';

const mainNavItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', badge: null },
  { path: '/tasks', icon: ClipboardList, label: 'Task Center', badge: '8' },
  { path: '/complaints', icon: AlertTriangle, label: 'Complaints', badge: '6' },
  { path: '/waste-operations', icon: Trash2, label: 'Waste Operations', badge: null },
];

const ecosystemNavItems = [
  { path: '/organization-map', icon: MapPin, label: 'Organization Map', badge: null },
  { path: '/partner-discovery', icon: Users, label: 'Partner Discovery', badge: null },
  { path: '/collaboration', icon: Handshake, label: 'Collaborations', badge: '2' },
];

const intelligenceNavItems = [
  { path: '/data-contribution', icon: Database, label: 'Data Contribution', badge: null },
  { path: '/environmental-intelligence', icon: Globe, label: 'Environmental Data', badge: null },
  { path: '/intelligence-map', icon: Map, label: 'Intelligence Map', badge: null },
  { path: '/ai-intelligence', icon: Brain, label: 'AI Intelligence', badge: '3' },
];

const managementNavItems = [
  { path: '/impact', icon: TrendingUp, label: 'Impact Dashboard', badge: null },
  { path: '/performance', icon: Award, label: 'Performance', badge: null },
  { path: '/notifications', icon: Bell, label: 'Notifications', badge: null },
  { path: '/escalations', icon: ShieldAlert, label: 'Escalations', badge: '1' },
  { path: '/reporting', icon: FileText, label: 'Reporting', badge: null },
];

const adminNavItems = [
  { path: '/organization-profile', icon: Building2, label: 'Organization Profile', badge: null },
  { path: '/command-center', icon: Shield, label: 'Command Center', badge: null },
  { path: '/api-integration', icon: Zap, label: 'API Integration', badge: null },
  { path: '/eco-smart-connection', icon: Network, label: 'ECO-SMART Connection', badge: null },
  { path: '/settings', icon: Settings, label: 'Settings', badge: null },
];

export default function Sidebar() {
  const { currentOrg, sidebarOpen, setSidebarOpen, simpleMode } = useApp();
  const location = useLocation();

  const renderNavGroup = (items, label) => (
    <div className="sidebar-section">
      {label && <div className="sidebar-section-label">{label}</div>}
      {items.map(item => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <item.icon size={18} className="sidebar-link-icon" />
          <span>{item.label}</span>
          {item.badge && <span className="sidebar-link-badge">{item.badge}</span>}
        </NavLink>
      ))}
    </div>
  );

  return (
    <aside className={`app-sidebar ${!sidebarOpen ? 'collapsed' : ''}`}>
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <Leaf size={18} />
        </div>
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-name">ECO-SMART</span>
          <span className="sidebar-brand-sub">Authority & Partner Portal</span>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
        {renderNavGroup(mainNavItems, 'Operations')}
        {renderNavGroup(ecosystemNavItems, 'Ecosystem')}
        {renderNavGroup(intelligenceNavItems, 'Intelligence')}
        {!simpleMode && renderNavGroup(managementNavItems, 'Management')}
        {!simpleMode && renderNavGroup(adminNavItems, 'Administration')}
      </div>

      <div className="sidebar-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '6px',
            background: 'rgba(255,255,255,0.1)', display: 'flex',
            alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem'
          }}>
            🏙️
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.9)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {currentOrg.name}
            </div>
            <div style={{ fontSize: '0.6875rem', color: 'rgba(255,255,255,0.4)' }}>
              {currentOrg.verified ? '✓ Verified' : 'Pending'}
            </div>
          </div>
        </div>
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.location.href = '/'; }}
          className="sidebar-link"
          style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem' }}
        >
          <ArrowLeft size={14} />
          <span>Exit Portal</span>
        </a>
      </div>
    </aside>
  );
}
