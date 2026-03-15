import React from 'react';

export default function RoleSelectPage({ onSelect, onBack }) {
  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <div style={styles.logoRow}>
          <div style={styles.logoIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div>
            <div style={styles.appName}>LifeChain</div>
            <div style={styles.appSub}>BLOCKCHAIN HEALTH RECORDS</div>
          </div>
        </div>

        <div style={styles.title}>Create account</div>
        <div style={styles.sub}>நீங்க யாரா register பண்ண விரும்புறீங்க?</div>

        <div style={styles.roleGrid}>
          <button style={styles.roleCard} onClick={() => onSelect('patient')}>
            <div style={{ ...styles.roleIcon, background: '#EFF6FF' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <div style={styles.roleTitle}>Patient</div>
            <div style={styles.roleDesc}>உங்க health records manage பண்ணுங்க, doctors-க்கு access கொடுங்க</div>
            <div style={{ ...styles.roleBadge, background: '#EFF6FF', color: '#2563EB' }}>Create account for Patient →</div>
          </button>

          <button style={styles.roleCard} onClick={() => onSelect('doctor')}>
            <div style={{ ...styles.roleIcon, background: '#F0FDF4' }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                <polyline points="9 22 9 12 15 12 15 22"/>
                <line x1="12" y1="5" x2="12" y2="9"/>
                <line x1="10" y1="7" x2="14" y2="7"/>
              </svg>
            </div>
            <div style={styles.roleTitle}>Doctor</div>
            <div style={styles.roleDesc}>Patient records access பண்ணுங்க, appointments manage பண்ணுங்க</div>
            <div style={{ ...styles.roleBadge, background: '#F0FDF4', color: '#16A34A' }}>Create account for Doctor →</div>
          </button>
        </div>

        <button style={styles.backBtn} onClick={onBack}>← Back to Login</button>
      </div>
    </div>
  );
}

const styles = {
  bg: { minHeight: '100vh', background: 'linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif", padding: 20 },
  card: { background: 'white', borderRadius: 20, padding: '36px 40px', width: '100%', maxWidth: 520, boxShadow: '0 4px 32px rgba(0,0,0,0.08)', border: '1px solid #E2E8F0' },
  logoRow: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 },
  logoIcon: { width: 42, height: 42, background: '#2563EB', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  appName: { fontSize: 20, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.5px' },
  appSub: { fontSize: 9, color: '#94A3B8', fontFamily: 'monospace', marginTop: 1 },
  title: { fontSize: 22, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.4px' },
  sub: { fontSize: 13, color: '#94A3B8', marginTop: 4, marginBottom: 24 },
  roleGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 },
  roleCard: { background: 'white', border: '1.5px solid #E2E8F0', borderRadius: 14, padding: '20px 16px', cursor: 'pointer', textAlign: 'left', fontFamily: "'DM Sans', sans-serif", transition: 'all 0.15s' },
  roleIcon: { width: 52, height: 52, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  roleTitle: { fontSize: 16, fontWeight: 700, color: '#0F172A', marginBottom: 6 },
  roleDesc: { fontSize: 11, color: '#64748B', lineHeight: 1.5, marginBottom: 12 },
  roleBadge: { fontSize: 11, fontWeight: 600, padding: '5px 10px', borderRadius: 8, display: 'inline-block' },
  backBtn: { marginTop: 20, background: 'none', border: 'none', color: '#94A3B8', fontSize: 13, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
};
