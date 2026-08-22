import React, { createContext, useContext, useState, useCallback } from 'react';
import { CURRENT_ORG, DEMO_NOTIFICATIONS } from '../data/demoData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentOrg, setCurrentOrg] = useState(CURRENT_ORG);
  const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [simpleMode, setSimpleMode] = useState(false);
  const [userRole, setUserRole] = useState('Organization Admin');

  const login = useCallback((org = CURRENT_ORG) => {
    setCurrentOrg(org);
    setIsLoggedIn(true);
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const value = {
    isLoggedIn,
    currentOrg,
    notifications,
    unreadCount,
    sidebarOpen,
    simpleMode,
    userRole,
    login,
    logout,
    markNotificationRead,
    setSidebarOpen,
    setSimpleMode,
    setUserRole,
    setCurrentOrg,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
