import React, { useState } from 'react';

const PAGE_TITLES = {
  dashboard: 'Dashboard', records: 'Records', access: 'Access Control',
  upload: 'Upload Record', qr: 'Emergency QR', blockchain: 'Blockchain Log',
  appointments: 'Appointments',
};

function WalletButton() {
  const [wallet, setWallet] = useState(null);
  const [connecting, setConnecting] = useState(false);

  const connect = async () => {
    if (!window.ethereum) { alert('MetaMask இல்ல! metamask.io-ல install பண்ணுங்க'); return; }
    setConnecting(true);
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const addr = accounts[0];
      setWallet(addr.slice(0, 6) + '...' + addr.slice(-4));
    } catch (err) { console.error(err); }
    setConnecting(false);
  };

  if (wallet) {
    return (
      <button className="wallet-btn wallet-connected" onClick={() => setWallet(null)} title="Disconnect">
        <span className="wallet-dot" />{wallet}
      </button>
    );
  }
  return (
    <button className="wallet-btn wallet-disconnected" onClick={connect} disabled={connecting}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="2" y="7" width="20" height="15" rx="2"/>
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
        <line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
      {connecting ? 'Connecting...' : 'Connect Wallet'}
    </button>
  );
}

export function Topbar({ activePage, user }) {
  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
    : '??';
  const isDoctor = user?.role === 'doctor';

  return (
    <div className="topbar">
      <div className="topbar-title">{PAGE_TITLES[activePage] || activePage}</div>
      <div className="topbar-right">
        <div className="chain-status"><div className="dot-live" />Blockchain: Live</div>
        <WalletButton />
        <div
          className="user-circle"
          style={isDoctor ? { background: '#DCFCE7', color: '#16A34A' } : {}}
          title={user?.name}
        >
          {initials}
        </div>
      </div>
    </div>
  );
}

export function Toast({ message }) {
  if (!message) return null;
  return <div className="toast">{message}</div>;
}

export default Topbar;
