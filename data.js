import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Registrations from './pages/Registrations';
import DiveSites from './pages/DiveSites';
import Dives from './pages/Dives';
import Users from './pages/Users';
import Settings from './pages/Settings';
import Register from './pages/Register';

const NAV = [
  { to: '/',            label: 'דשבורד',            icon: 'ti-dashboard' },
  { to: '/registrations', label: 'הרשמות',          icon: 'ti-list-check' },
  { to: '/dives',       label: 'צלילות',             icon: 'ti-scuba-diving' },
  { to: '/sites',       label: 'אתרים',              icon: 'ti-map-pin' },
  { to: '/users',       label: 'משתמשים',            icon: 'ti-users' },
  { to: '/settings',   label: 'הגדרות',              icon: 'ti-settings' },
];

function Layout({ role, setRole, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Topbar */}
      <header style={{
        background: '#fff', borderBottom: '0.5px solid rgba(0,0,0,0.1)',
        padding: '0 1.5rem', height: 56, display: 'flex', alignItems: 'center', gap: 12,
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%', background: '#0F6E56',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>
          <i className="ti ti-scuba-diving" style={{ color: '#fff', fontSize: 18 }} />
        </div>
        <span style={{ fontWeight: 500, fontSize: 15 }}>אינדיגו מרכז צלילה וים</span>
        <div style={{ flex: 1 }} />
        <select
          value={role} onChange={e => setRole(e.target.value)}
          style={{ fontSize: 12, padding: '4px 8px', width: 'auto', border: '0.5px solid rgba(0,0,0,0.15)', borderRadius: 6 }}
        >
          <option value="admin">מנהל ראשי</option>
          <option value="manager">מנהל צלילות</option>
          <option value="viewer">צופה בלבד</option>
        </select>
        <span className={`badge ${role === 'admin' ? 'b-red' : role === 'manager' ? 'b-blue' : 'b-gray'}`}>
          {role === 'admin' ? 'מנהל ראשי' : role === 'manager' ? 'מנהל צלילות' : 'צופה'}
        </span>
      </header>

      <div style={{ display: 'flex', flex: 1 }}>
        {/* Sidebar */}
        <nav style={{
          width: 200, background: '#fff', borderLeft: '0.5px solid rgba(0,0,0,0.1)',
          padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: 4,
          position: 'sticky', top: 56, height: 'calc(100vh - 56px)', overflowY: 'auto'
        }}>
          {NAV.map(n => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px',
                borderRadius: 8, fontSize: 13, textDecoration: 'none', transition: 'all .15s',
                background: isActive ? '#E1F5EE' : 'transparent',
                color: isActive ? '#085041' : '#6b7280', fontWeight: isActive ? 500 : 400,
              })}
            >
              <i className={`ti ${n.icon}`} style={{ fontSize: 17 }} />
              {n.label}
            </NavLink>
          ))}
          <div style={{ flex: 1 }} />
          <NavLink to="/register/demo-dive"
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px',
              borderRadius: 8, fontSize: 13, textDecoration: 'none', color: '#0F6E56',
              background: '#E1F5EE', fontWeight: 500, marginTop: 8 }}
          >
            <i className="ti ti-external-link" style={{ fontSize: 16 }} />
            טופס הרשמה
          </NavLink>
        </nav>

        {/* Main */}
        <main style={{ flex: 1, overflowY: 'auto' }}>
          {React.cloneElement(children, { role })}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [role, setRole] = useState('admin');
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register/:diveId" element={<Register />} />
        <Route path="*" element={
          <Layout role={role} setRole={setRole}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/registrations" element={<Registrations />} />
              <Route path="/dives" element={<Dives />} />
              <Route path="/sites" element={<DiveSites />} />
              <Route path="/users" element={<Users />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  );
}
