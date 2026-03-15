import React, { useState } from 'react';
import { FileText, Heart, Clock, Layout, Activity } from 'lucide-react';

const INITIAL_RECORDS = [
  { name: 'Blood test report', hospital: 'Apollo Hospital', date: '12 Mar 2026', hash: '#bc7f3a91d4e2...e291', icon: FileText, bg: 'var(--blue-50)', color: 'var(--blue-600)' },
  { name: 'ECG report', hospital: 'MIOT Hospital', date: '02 Feb 2026', hash: '#3d91fe88b2c1...bc02', icon: Heart, bg: '#F0FDF4', color: 'var(--green-600)' },
  { name: 'Prescription — Metformin 500mg', hospital: 'Dr. Priya Nair', date: '10 Mar 2026', hash: '#a02c1b774f3e...ff84', icon: Clock, bg: 'var(--amber-100)', color: 'var(--amber-600)' },
  { name: 'Chest X-ray', hospital: 'Fortis Hospital', date: '15 Jan 2026', hash: '#9f12da00c7e4...770c', icon: Layout, bg: '#FAF5FF', color: '#7C3AED' },
  { name: 'Diabetes diagnosis report', hospital: 'Apollo Hospital', date: '05 Jan 2026', hash: '#d41c99f3a8b2...12cc', icon: Activity, bg: 'var(--blue-50)', color: 'var(--blue-600)' },
];

export default function Records({ showToast }) {
  const [records, setRecords] = useState(INITIAL_RECORDS.map(r => ({ ...r, verified: false, verifying: false })));

  const verify = (i) => {
    const updated = [...records];
    updated[i] = { ...updated[i], verifying: true };
    setRecords(updated);
    setTimeout(() => {
      const u2 = [...updated];
      u2[i] = { ...u2[i], verifying: false, verified: true };
      setRecords(u2);
      showToast('Hash verified — no tampering detected!');
    }, 1200);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title">My records</div>
        <div className="page-sub">All your medical records secured on blockchain</div>
      </div>
      <div className="card">
        <div className="card-title">All records ({records.length})</div>
        {records.map((r, i) => (
          <div className="record-item" key={i}>
            <div className="rec-icon" style={{ background: r.bg, color: r.color }}>
              <r.icon size={16} />
            </div>
            <div className="rec-info">
              <div className="rec-name">{r.name}</div>
              <div className="rec-meta">{r.hospital} · {r.date}</div>
              <div className="rec-hash">{r.hash}</div>
            </div>
            {r.verified
              ? <span className="verified-badge">Verified</span>
              : <button className="rec-verify" onClick={() => verify(i)} disabled={r.verifying}>
                  {r.verifying ? 'Checking...' : 'Verify'}
                </button>
            }
          </div>
        ))}
      </div>
    </div>
  );
}
