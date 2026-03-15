import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import { Topbar, Toast } from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Records from './pages/Records';
import AccessControl from './pages/AccessControl';
import UploadRecord from './pages/UploadRecord';
import EmergencyQR from './pages/EmergencyQR';
import BlockchainLog from './pages/BlockchainLog';
import Appointments from './pages/Appointments';
import LoginPage from './pages/LoginPage';
import RoleSelectPage from './pages/RoleSelectPage';
import PatientRegisterPage from './pages/PatientRegisterPage';
import DoctorRegisterPage from './pages/DoctorRegisterPage';
import './styles.css';

// Pages available for each role
const PATIENT_PAGES = {
  dashboard: Dashboard, records: Records, access: AccessControl,
  upload: UploadRecord, qr: EmergencyQR, blockchain: BlockchainLog,
  appointments: Appointments,
};
const DOCTOR_PAGES = {
  dashboard: Dashboard, appointments: Appointments,
  records: Records, access: AccessControl, blockchain: BlockchainLog,
};

// Auth screens
const SCREEN = { LOGIN: 'login', ROLE: 'role', PATIENT_REG: 'patient_reg', DOCTOR_REG: 'doctor_reg', APP: 'app' };

export default function App() {
  const [screen, setScreen] = useState(SCREEN.LOGIN);
  const [user, setUser] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [toast, setToast] = useState('');

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setActivePage('dashboard');
    setScreen(SCREEN.APP);
    showToast(`Welcome back, ${loggedInUser.name?.split(' ')[0] || 'User'}! 👋`);
  };

  const handleRegistered = (newUser) => {
    setUser(newUser);
    setActivePage('dashboard');
    setScreen(SCREEN.APP);
    showToast(`Welcome to LifeChain, ${newUser.name?.split(' ')[0] || 'User'}! 🎉`);
  };

  const handleLogout = () => {
    setUser(null);
    setScreen(SCREEN.LOGIN);
    setActivePage('dashboard');
  };

  // Auth screens
  if (screen === SCREEN.LOGIN) return <LoginPage onLogin={handleLogin} onGoRegister={() => setScreen(SCREEN.ROLE)} />;
  if (screen === SCREEN.ROLE) return <RoleSelectPage onSelect={r => setScreen(r === 'patient' ? SCREEN.PATIENT_REG : SCREEN.DOCTOR_REG)} onBack={() => setScreen(SCREEN.LOGIN)} />;
  if (screen === SCREEN.PATIENT_REG) return <PatientRegisterPage onRegistered={handleRegistered} onBack={() => setScreen(SCREEN.ROLE)} />;
  if (screen === SCREEN.DOCTOR_REG) return <DoctorRegisterPage onRegistered={handleRegistered} onBack={() => setScreen(SCREEN.ROLE)} />;

  // Main App
  const PAGES = user?.role === 'doctor' ? DOCTOR_PAGES : PATIENT_PAGES;
  const PageComponent = PAGES[activePage] || Dashboard;

  return (
    <div className="app">
      <Toast message={toast} />
      <div className="layout">
        <Sidebar activePage={activePage} setActivePage={setActivePage} user={user} onLogout={handleLogout} />
        <div className="main-area">
          <Topbar activePage={activePage} user={user} />
          <div className="main-content">
            <PageComponent showToast={showToast} user={user} />
          </div>
        </div>
      </div>
    </div>
  );
}
