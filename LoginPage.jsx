import React, { useState } from 'react';

export default function LoginPage({ onLogin, onGoRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setError('');
    if (!email || !password) { setError('Email மற்றும் Password கொடுங்க'); return; }
    setLoading(true);
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('lc_users') || '[]');
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        onLogin(user);
      } else {
        setError('Email அல்லது Password தவறு. Account இல்லன்னா Register பண்ணுங்க.');
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        {/* Logo */}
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

        <div style={styles.title}>Welcome back</div>
        <div style={styles.sub}>உங்க account-ல sign in பண்ணுங்க</div>

        <div style={styles.label}>Email address</div>
        <input
          style={styles.input}
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
        />

        <div style={styles.label}>Password</div>
        <input
          style={styles.input}
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={e => setPassword(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
        />

        {error && <div style={styles.error}>{error}</div>}

        <button style={styles.btn} onClick={handleLogin} disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <div style={styles.divider}><span>or</span></div>

        <button style={styles.registerBtn} onClick={onGoRegister}>
          Create new account
        </button>

        <div style={styles.hint}>
          Demo: Register பண்ணி உள்ளே போங்க — எந்த email-உம் வேலை செய்யும்
        </div>
      </div>
    </div>
  );
}

const styles = {
  bg: { minHeight: '100vh', background: 'linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif", padding: 20 },
  card: { background: 'white', borderRadius: 20, padding: '36px 40px', width: '100%', maxWidth: 420, boxShadow: '0 4px 32px rgba(0,0,0,0.08)', border: '1px solid #E2E8F0' },
  logoRow: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 },
  logoIcon: { width: 42, height: 42, background: '#2563EB', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  appName: { fontSize: 20, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.5px' },
  appSub: { fontSize: 9, color: '#94A3B8', fontFamily: 'monospace', marginTop: 1 },
  title: { fontSize: 22, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.4px' },
  sub: { fontSize: 13, color: '#94A3B8', marginTop: 4, marginBottom: 24 },
  label: { fontSize: 12, fontWeight: 600, color: '#334155', marginBottom: 6, marginTop: 14 },
  input: { width: '100%', padding: '10px 14px', border: '1.5px solid #E2E8F0', borderRadius: 10, fontSize: 13, fontFamily: "'DM Sans', sans-serif", outline: 'none', color: '#0F172A', boxSizing: 'border-box' },
  error: { marginTop: 12, padding: '10px 14px', background: '#FEE2E2', color: '#DC2626', borderRadius: 8, fontSize: 12 },
  btn: { width: '100%', marginTop: 20, padding: '12px', background: '#2563EB', color: 'white', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
  divider: { textAlign: 'center', margin: '16px 0', color: '#94A3B8', fontSize: 12, position: 'relative' },
  registerBtn: { width: '100%', padding: '11px', background: 'white', color: '#2563EB', border: '1.5px solid #DBEAFE', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
  hint: { marginTop: 16, fontSize: 11, color: '#94A3B8', textAlign: 'center', lineHeight: 1.5 },
};
