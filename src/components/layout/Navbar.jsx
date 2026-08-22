import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  Search, Bell, Settings, Menu, ChevronDown, ArrowLeft, ExternalLink,
  User, LogOut, Moon, Sun, HelpCircle
} from 'lucide-react';

export default function Navbar() {
  const { currentOrg, notifications, unreadCount, sidebarOpen, setSidebarOpen, logout } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const priorityColor = (p) => {
    const map = { critical: '#e53e3e', high: '#dd6b20', warning: '#dd6b20', info: '#3182ce', success: '#1a9a5a', danger: '#e53e3e' };
    return map[p] || '#718096';
  };

  return (
    <>
      {/* Return to ECO-SMART Bar */}
      <div className="return-bar">
        <a href="https://eco-smart.in" className="return-bar-link" target="_blank" rel="noopener noreferrer">
          <ArrowLeft size={14} />
          <span>← Return to ECO-SMART</span>
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <a href="https://eco-smart.in" className="return-bar-link" target="_blank" rel="noopener noreferrer">
            <ExternalLink size={12} />
            <span>Open Citizen Portal</span>
          </a>
          <a href="https://eco-smart.in" className="return-bar-link" target="_blank" rel="noopener noreferrer">
            <ExternalLink size={12} />
            <span>Public ECO-SMART</span>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="app-navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="btn-icon btn-ghost" onClick={() => setSidebarOpen(!sidebarOpen)}>
            <Menu size={20} />
          </button>

          <div className="search-input-wrapper" style={{ width: '320px' }}>
            <Search size={16} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search tasks, complaints, organizations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {/* Notifications */}
          <div ref={notifRef} style={{ position: 'relative' }}>
            <button
              className={`btn-icon btn-ghost ${unreadCount > 0 ? 'notification-dot' : ''}`}
              onClick={() => setShowNotifications(!showNotifications)}
              style={{ position: 'relative' }}
            >
              <Bell size={20} />
            </button>

            {showNotifications && (
              <div style={{
                position: 'absolute', right: 0, top: '100%', marginTop: '8px',
                width: '380px', background: 'white', borderRadius: '8px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.12)', border: '1px solid var(--border-light)',
                zIndex: 100, animation: 'slideDown 0.2s ease'
              }}>
                <div style={{ padding: '16px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: '0.9375rem' }}>Notifications</h4>
                  {unreadCount > 0 && <span className="badge badge-info">{unreadCount} new</span>}
                </div>
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {notifications.slice(0, 6).map(n => (
                    <div key={n.id} style={{
                      padding: '12px 16px', borderBottom: '1px solid var(--border-light)',
                      background: n.read ? 'white' : 'var(--navy-50)', cursor: 'pointer',
                      transition: 'background 0.15s'
                    }}
                    onClick={() => navigate('/notifications')}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: priorityColor(n.priority), marginTop: '6px', flexShrink: 0 }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--navy-900)' }}>{n.title}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{n.message}</div>
                          <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', marginTop: '4px' }}>{n.time}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ padding: '12px 16px', textAlign: 'center' }}>
                  <button className="btn btn-ghost btn-sm" onClick={() => { navigate('/notifications'); setShowNotifications(false); }}>
                    View All Notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          <button className="btn-icon btn-ghost" onClick={() => navigate('/settings')}>
            <Settings size={20} />
          </button>

          {/* Profile Dropdown */}
          <div ref={profileRef} style={{ position: 'relative' }}>
            <button
              className="btn-ghost"
              onClick={() => setShowProfile(!showProfile)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '6px' }}
            >
              <div style={{
                width: '32px', height: '32px', borderRadius: '6px',
                background: 'var(--navy-100)', display: 'flex', alignItems: 'center',
                justifyContent: 'center', color: 'var(--navy-700)', fontWeight: 700, fontSize: '0.75rem'
              }}>
                {currentOrg.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--navy-900)' }}>
                  {currentOrg.name.length > 20 ? currentOrg.name.slice(0, 20) + '...' : currentOrg.name}
                </div>
                <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>{currentOrg.typeLabel}</div>
              </div>
              <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
            </button>

            {showProfile && (
              <div style={{
                position: 'absolute', right: 0, top: '100%', marginTop: '8px',
                width: '240px', background: 'white', borderRadius: '8px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.12)', border: '1px solid var(--border-light)',
                zIndex: 100, animation: 'slideDown 0.2s ease', overflow: 'hidden'
              }}>
                <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '0.8125rem', fontWeight: 600 }}>{currentOrg.representative.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{currentOrg.representative.designation}</div>
                </div>
                <div style={{ padding: '4px' }}>
                  <button className="sidebar-link" style={{ color: 'var(--text-primary)', width: '100%' }} onClick={() => { navigate('/organization-profile'); setShowProfile(false); }}>
                    <Building2 size={16} /> <span>Organization Profile</span>
                  </button>
                  <button className="sidebar-link" style={{ color: 'var(--text-primary)', width: '100%' }} onClick={() => { navigate('/settings'); setShowProfile(false); }}>
                    <Settings size={16} /> <span>Settings</span>
                  </button>
                  <button className="sidebar-link" style={{ color: 'var(--text-primary)', width: '100%' }}>
                    <HelpCircle size={16} /> <span>Help & Support</span>
                  </button>
                </div>
                <div style={{ padding: '4px', borderTop: '1px solid var(--border-light)' }}>
                  <button className="sidebar-link" style={{ color: 'var(--red-500)', width: '100%' }} onClick={() => { logout(); navigate('/'); setShowProfile(false); }}>
                    <LogOut size={16} /> <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
