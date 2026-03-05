import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const PatientDashboard = () => {
  const { patient, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/dashboard', label: 'Overview', icon: '⬡', end: true },
    { to: '/dashboard/doctors', label: 'Find Doctors', icon: '✦' },
    { to: '/dashboard/appointments', label: 'My Appointments', icon: '◈' },
    { to: '/dashboard/profile', label: 'Profile', icon: '◉' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .pd-root {
          display: flex;
          min-height: 100vh;
          background: #060912;
          font-family: 'DM Sans', sans-serif;
          color: #e8eaf0;
        }

        /* ── Sidebar ── */
        .pd-sidebar {
          width: 260px;
          min-height: 100vh;
          background: #0c1120;
          border-right: 1px solid rgba(99,179,237,0.08);
          display: flex;
          flex-direction: column;
          padding: 0;
          position: fixed;
          left: 0; top: 0; bottom: 0;
          z-index: 100;
          transition: transform 0.3s ease;
        }
        .pd-sidebar.closed { transform: translateX(-100%); }

        .pd-logo {
          padding: 28px 24px 20px;
          border-bottom: 1px solid rgba(99,179,237,0.08);
        }
        .pd-logo-mark {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.5px;
        }
        .pd-logo-mark span { color: #4fc3f7; }
        .pd-logo-sub {
          font-size: 11px;
          color: #4a5568;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-top: 2px;
        }

        .pd-user-card {
          margin: 20px 16px;
          padding: 14px 16px;
          background: rgba(79,195,247,0.05);
          border: 1px solid rgba(79,195,247,0.1);
          border-radius: 12px;
        }
        .pd-user-name {
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 14px;
          color: #e8eaf0;
        }
        .pd-user-badge {
          display: inline-block;
          margin-top: 4px;
          padding: 2px 8px;
          background: rgba(79,195,247,0.15);
          border: 1px solid rgba(79,195,247,0.3);
          border-radius: 20px;
          font-size: 10px;
          color: #4fc3f7;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .pd-nav { flex: 1; padding: 8px 12px; }
        .pd-nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 14px;
          border-radius: 10px;
          color: #6b7280;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.2s;
          margin-bottom: 2px;
        }
        .pd-nav-item:hover { background: rgba(255,255,255,0.04); color: #d1d5db; }
        .pd-nav-item.active {
          background: rgba(79,195,247,0.1);
          color: #4fc3f7;
          border: 1px solid rgba(79,195,247,0.15);
        }
        .pd-nav-icon { font-size: 16px; width: 20px; text-align: center; }

        .pd-logout-wrap { padding: 16px; border-top: 1px solid rgba(99,179,237,0.08); }
        .pd-logout-btn {
          width: 100%;
          padding: 10px;
          background: rgba(239,68,68,0.08);
          border: 1px solid rgba(239,68,68,0.2);
          border-radius: 10px;
          color: #f87171;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'DM Sans', sans-serif;
        }
        .pd-logout-btn:hover { background: rgba(239,68,68,0.15); }

        /* ── Main ── */
        .pd-main {
          margin-left: 260px;
          flex: 1;
          min-height: 100vh;
          background: #060912;
        }

        .pd-topbar {
          height: 60px;
          border-bottom: 1px solid rgba(99,179,237,0.06);
          display: flex;
          align-items: center;
          padding: 0 32px;
          justify-content: space-between;
          background: rgba(6,9,18,0.8);
          backdrop-filter: blur(10px);
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .pd-topbar-title {
          font-family: 'Syne', sans-serif;
          font-size: 15px;
          font-weight: 600;
          color: #9ca3af;
          letter-spacing: 0.5px;
        }
        .pd-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #9ca3af;
          font-size: 22px;
          cursor: pointer;
        }
        .pd-content { padding: 32px; }

        /* ── Overlay for mobile ── */
        .pd-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          z-index: 90;
        }
        .pd-overlay.show { display: block; }

        @media (max-width: 768px) {
          .pd-sidebar { transform: translateX(-100%); }
          .pd-sidebar.open { transform: translateX(0); }
          .pd-main { margin-left: 0; }
          .pd-menu-btn { display: block; }
          .pd-content { padding: 20px 16px; }
        }
      `}</style>

      <div className="pd-root">
        {/* Mobile overlay */}
        <div className={`pd-overlay ${sidebarOpen ? 'show' : ''}`} onClick={() => setSidebarOpen(false)} />

        {/* Sidebar */}
        <aside className={`pd-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="pd-logo">
            <div className="pd-logo-mark">Med<span>Book</span></div>
            <div className="pd-logo-sub">Patient Portal</div>
          </div>

          <div className="pd-user-card">
            <div className="pd-user-name">{patient?.name || 'Patient'}</div>
            <span className="pd-user-badge">Patient</span>
          </div>

          <nav className="pd-nav">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `pd-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <span className="pd-nav-icon">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pd-logout-wrap">
            <button className="pd-logout-btn" onClick={handleLogout}>⬡ Sign Out</button>
          </div>
        </aside>

        {/* Main content */}
        <main className="pd-main">
          <div className="pd-topbar">
            <button className="pd-menu-btn" onClick={() => setSidebarOpen(true)}>☰</button>
            <div className="pd-topbar-title">Patient Dashboard</div>
            <div style={{fontSize:'13px',color:'#4a5568'}}>
              {new Date().toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' })}
            </div>
          </div>
          <div className="pd-content">
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
};

export default PatientDashboard;