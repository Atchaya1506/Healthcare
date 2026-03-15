import React from 'react';
import { LayoutDashboard, FileText, Lock, Upload, QrCode, Link2, CalendarDays, LogOut } from 'lucide-react';

const PATIENT_NAV = [
  { id: 'dashboard',    label: 'Dashboard',      icon: LayoutDashboard },
  { id: 'records',      label: 'My Records',      icon: FileText, badge: '12' },
  { id: 'appointments', label: 'Appointments',    icon: CalendarDays },
  { id: 'access',       label: 'Access Control',  icon: Lock },
  { id: 'upload',       label: 'Upload Record',   icon: Upload },
  { id: 'qr',           label: 'Emergency QR',    icon: QrCode },
  { id: 'blockchain',   label: 'Blockchain Log',  icon: Link2 },
];

const DOCTOR_NAV = [
  { id: 'dashboard',    label: 'Dashboard',       icon: LayoutDashboard },
  { id: 'appointments', label: 'Appointments',    icon: CalendarDays },
  { id: 'records',      label: 'Patient Records', icon: FileText },
  { id: 'access',       label: 'Access Requests', icon: Lock },
  { id: 'blockchain',   label: 'Blockchain Log',  icon: Link2 },
];

export default function Sidebar({ activePage, setActivePage, user, onLogout }) {
  const isDoctor = user?.role === 'doctor';
  const NAV = isDoctor ? DOCTOR_NAV : PATIENT_NAV;
  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : '??';

  return (
    <div className="sidebar">
      <div className="logo-area">
        <div className="logo">
          <div className="logo-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div>
            <div className="logo-name">LifeChain</div>
            <div className="logo-sub">v1.0 · BLOCKCHAIN</div>
          </div>
        </div>
      </div>

      <div className="patient-card" style={isDoctor ? { background: '#F0FDF4', borderColor: '#bbf7d0' } : {}}>
        <div className="patient-avatar" style={isDoctor ? { background: '#16A34A' } : {}}>
          {initials}
        </div>
        <div className="patient-name">{user?.name || 'User'}</div>
        <div className="patient-id" style={isDoctor ? { color: '#16A34A' } : {}}>
          {isDoctor ? `Dr. · ${user?.specialization || 'Doctor'}` : `PID: LC-${user?.id?.toString().slice(-6) || '000000'}`}
        </div>
        <div className="patient-chain">
          <div className="dot-live" />
          0x3f9a...b72c
        </div>
      </div>

      <nav className="nav">
        {NAV.map(({ id, label, icon: Icon, badge }) => (
          <button
            key={id}
            className={`nav-item ${activePage === id ? 'active' : ''}`}
            onClick={() => setActivePage(id)}
          >
            <Icon size={16} />
            {label}
            {badge && <span className="nav-badge">{badge}</span>}
          </button>
        ))}
      </nav>

      <div style={{ padding: '8px 8px 16px' }}>
        <button
          onClick={onLogout}
          style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '9px 10px', borderRadius: 8, border: 'none', background: 'none', cursor: 'pointer', fontSize: 13, color: '#94A3B8', fontFamily: 'var(--font)' }}
        >
          <LogOut size={15} /> Logout
        </button>
      </div>
    </div>
  );
}
