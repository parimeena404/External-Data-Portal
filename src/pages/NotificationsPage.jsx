import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Bell, CheckCircle2, AlertTriangle, ShieldAlert, Sparkles,
  Check, Filter, Trash2
} from 'lucide-react';

export default function NotificationsPage() {
  const { notifications, markNotificationRead } = useApp();
  const [filter, setFilter] = useState('all');

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'critical') return n.priority === 'critical' || n.priority === 'danger';
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">Notification & Operational Alerts Center</h1>
          <p className="page-subtitle">
            System dispatch alerts, escalation flags, verification confirmations, and AI hotspot warnings.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <div className={`tab ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
          All Notifications ({notifications.length})
        </div>
        <div className={`tab ${filter === 'unread' ? 'active' : ''}`} onClick={() => setFilter('unread')}>
          Unread Only
        </div>
        <div className={`tab ${filter === 'critical' ? 'active' : ''}`} onClick={() => setFilter('critical')}>
          Critical & Escalations
        </div>
      </div>

      {/* Notifications List */}
      <div className="card">
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {filtered.map(notif => (
            <div
              key={notif.id}
              onClick={() => markNotificationRead(notif.id)}
              style={{
                padding: '16px 24px',
                borderBottom: '1px solid var(--border-light)',
                background: notif.read ? 'white' : 'var(--navy-50)',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '16px',
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
            >
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '8px',
                  background: notif.priority === 'critical' ? 'var(--red-100)' : notif.priority === 'warning' ? 'var(--orange-100)' : 'var(--blue-100)',
                  color: notif.priority === 'critical' ? 'var(--red-600)' : notif.priority === 'warning' ? 'var(--orange-600)' : 'var(--blue-600)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  {notif.priority === 'critical' ? <ShieldAlert size={20} /> : notif.priority === 'warning' ? <AlertTriangle size={20} /> : <Bell size={20} />}
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--navy-900)' }}>
                      {notif.title}
                    </h4>
                    <span className={`badge badge-${notif.priority === 'critical' ? 'danger' : notif.priority === 'warning' ? 'warning' : 'info'}`}>
                      {notif.priority.toUpperCase()}
                    </span>
                    {!notif.read && <span className="badge badge-navy">NEW</span>}
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--navy-700)', marginTop: '4px' }}>
                    {notif.message}
                  </p>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                    {notif.time}
                  </div>
                </div>
              </div>

              {!notif.read && (
                <button
                  onClick={(e) => { e.stopPropagation(); markNotificationRead(notif.id); }}
                  className="btn btn-sm btn-ghost"
                  title="Mark as Read"
                >
                  <Check size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
