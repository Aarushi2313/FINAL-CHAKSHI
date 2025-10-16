import React, { useState, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useAuth } from '../contexts/AuthContext';

// ClerkLayout composes the Clerk-specific Navbar and Sidebar and renders nested routes via Outlet.
// It also provides a small context object to children via Outlet context (used by Clerk pages).
const ClerkLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('en');
  const [isOnline, setIsOnline] = useState(true);
  const [notifications, setNotifications] = useState([]);

  const { user } = useAuth() || {};

  const addNotification = useCallback((notification) => {
    setNotifications((prev) => [{ id: Date.now(), ...notification }, ...prev].slice(0, 50));
  }, []);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        theme={theme}
        language={language}
        user={user}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar
          theme={theme}
          setTheme={setTheme}
          language={language}
          setLanguage={setLanguage}
          isOnline={isOnline}
          user={user}
          notifications={notifications}
          addNotification={addNotification}
        />

        <main className="flex-1 overflow-y-auto">
          {/* Provide commonly-used values to clerk child routes via Outlet context */}
          <Outlet context={{ addNotification, theme, language, isOnline, notifications }} />
        </main>
      </div>
    </div>
  );
};

export default ClerkLayout;