import React, { useState } from 'react';
import { FileText, Heart, Clock } from 'lucide-react';

const RECORDS = [
  { name: 'Blood test report', hospital: 'Apollo Hospital', date: '12 Mar 2026', color: 'var(--blue-50)', textColor: 'var(--blue-600)', icon: FileText },
  { name: 'ECG report', hospital: 'MIOT Hospital', date: '02 Feb 2026', color: '#F0FDF4', textColor: 'var(--green-600)', icon: Heart },
  { name: 'Prescription — Metformin', hospital: 'Dr. Priya Nair', date: '10 Mar 2026', color: 'var(--amber-100)', textColor: 'var(--amber-600)', icon: Clock },
];

const ACCESS = [
  { initials: 'PN', name: 'Dr. Priya Nair', role: 'Apollo · General physician', on: true, bg: 'var(--blue-100)', color: 'var(--blue-700)' },
  { initials: 'RK', name: 'Dr. Rajan Kumar', role: 'MIOT · Cardiologist', on: true, bg: '#F0FDF4', color: 'var(--green-600)' },
  { initials: 'FH', name: 'Fortis Hospital', role: 'Institution access', on: false, bg: 'var(--gray-100)', color: 'var(--gray-500)' },
];

export default function Dashboard({ showToast, user }) {
  const [access, setAccess] = useState(ACCESS);
  const firstName = user?.name?.split(' ')[0] || 'there';

  const toggle = (i) => {
    const updated = [...access];
    updated[i] = { ...updated[i], on: !updated[i].on };
    setAccess(updated);
    showToast(updated[i].on ? 'Access granted — recorded on blockchain' : 'Access revoked — recorded on blockchain');
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Good morning, {firstName} 👋</div>
        <div className="page-sub">Your health records are secure on the blockchain</div>
      </div>

      <div className="stats">
        {[
          { num: '12', label: 'Total records', tag: 'Secured', tagClass: 'tag-blue' },
          { num: '3',  label: 'Hospitals linked', tag: 'Active', tagClass: 'tag-green' },
          { num: '2',  label: 'Doctors with access', tag: 'Granted', tagClass: 'tag-amber' },
          { num: '0',  label: 'Tamper alerts', tag: 'All clear', tagClass: 'tag-green' },
        ].map((s, i) => (
          <div className="stat" key={i}>
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
            <div style={{ marginTop: 8 }}><span className={`tag ${s.tagClass}`}>{s.tag}</span></div>
          </div>
        ))}
      </div>

      <div className="section-grid">
        <div className="card">
          <div className="card-title">
            Recent records
            <button className="card-action">View all</button>
          </div>
          {RECORDS.map((r, i) => (
            <div className="record-item" key={i}>
              <div className="rec-icon" style={{ background: r.color, color: r.textColor }}>
                <r.icon size={16} />
              </div>
              <div className="rec-info">
                <div className="rec-name">{r.name}</div>
                <div className="rec-meta">{r.hospital} · {r.date}</div>
              </div>
              <span className="tag tag-green">Verified</span>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-title">Access activity</div>
          {access.map((a, i) => (
            <div className="access-item" key={i}>
              <div className="acc-avatar" style={{ background: a.bg, color: a.color }}>{a.initials}</div>
              <div className="acc-info">
                <div className="acc-name">{a.name}</div>
                <div className="acc-role">{a.role}</div>
              </div>
              <button className={`toggle ${a.on ? 'on' : 'off'}`} onClick={() => toggle(i)}>
                <div className="toggle-knob" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">Upcoming appointment</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '6px 0' }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--blue-50)', border: '1px solid var(--blue-100)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontSize: 10, color: 'var(--blue-600)', fontWeight: 600 }}>MAR</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--blue-700)', lineHeight: 1 }}>16</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 500 }}>Cardiology review — Fortis Hospital</div>
            <div style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 3 }}>
              10:30 AM · Dr. Suresh will have automatic read access to ECG + prescriptions
            </div>
          </div>
          <span className="tag tag-amber">Tomorrow</span>
        </div>
      </div>
    </div>
  );
}
