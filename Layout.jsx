import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserPlus,
  Home,
  Menu,
  X,
} from 'lucide-react';

export default function Layout({ title, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-shell">
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={closeSidebar}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-brand" onClick={closeSidebar}>
            <div className="brand-icon">
              <GraduationCap size={20} />
            </div>
            <span>StudentHub</span>
          </Link>
          <button
            className="mobile-menu-btn"
            onClick={closeSidebar}
            aria-label="Close sidebar"
            style={{ background: 'transparent', borderColor: 'rgba(255,255,255,0.2)', color: '#fff' }}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            onClick={closeSidebar}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/students"
            onClick={closeSidebar}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Users size={18} />
            <span>Students</span>
          </NavLink>

          <NavLink
            to="/register"
            onClick={closeSidebar}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <UserPlus size={18} />
            <span>Register Student</span>
          </NavLink>

          <NavLink
            to="/"
            end
            onClick={closeSidebar}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Home size={18} />
            <span>Home Page</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div style={{ fontWeight: 600, color: '#e2e8f0', marginBottom: 2 }}>
            StudentHub Portal
          </div>
          <div>Academic Record Management</div>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <span style={{ fontWeight: 700, color: 'var(--navy-900)', fontSize: '1.05rem' }}>
              {title || 'StudentHub – Student Management System'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Link to="/register" className="btn btn-teal btn-sm">
              <UserPlus size={16} />
              <span>New Student</span>
            </Link>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
