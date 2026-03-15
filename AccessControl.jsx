import React, { useState, useRef, useCallback } from 'react';

// ── ACCESS CONTROL ──────────────────────────────────────────
const DOCTORS = [
  { initials: 'PN', name: 'Dr. Priya Nair', role: 'Apollo Hospital · General physician · Since 01 Jan 2026', on: true, bg: 'var(--blue-100)', color: 'var(--blue-700)' },
  { initials: 'RK', name: 'Dr. Rajan Kumar', role: 'MIOT Hospital · Cardiologist · Since 02 Feb 2026', on: true, bg: '#F0FDF4', color: 'var(--green-600)' },
  { initials: 'SV', name: 'Dr. Suresh Venkat', role: 'Fortis Hospital · Cardiologist · Pending', on: false, bg: 'var(--gray-100)', color: 'var(--gray-500)' },
];
const HOSPITALS = [
  { initials: 'AP', name: 'Apollo Hospital', role: 'Chennai · Full record access', on: true, bg: 'var(--blue-50)', color: 'var(--blue-600)' },
  { initials: 'MI', name: 'MIOT Hospital', role: 'Chennai · ECG access only', on: true, bg: '#F0FDF4', color: 'var(--green-600)' },
  { initials: 'FO', name: 'Fortis Hospital', role: 'Chennai · Emergency access only', on: false, bg: 'var(--gray-100)', color: 'var(--gray-500)' },
  { initials: 'SH', name: 'Star Health Insurance', role: 'Claims verification · Read only', on: false, bg: 'var(--amber-100)', color: 'var(--amber-600)' },
];

function AccessList({ items, setItems, showToast }) {
  const toggle = (i) => {
    const updated = [...items];
    updated[i] = { ...updated[i], on: !updated[i].on };
    setItems(updated);
    showToast(updated[i].on ? 'Access granted — recorded on blockchain' : 'Access revoked — recorded on blockchain');
  };
  return items.map((a, i) => (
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
  ));
}

export function AccessControl({ showToast }) {
  const [doctors, setDoctors] = useState(DOCTORS);
  const [hospitals, setHospitals] = useState(HOSPITALS);
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Access control</div>
        <div className="page-sub">You control who sees your records — toggle anytime</div>
      </div>
      <div className="card">
        <div className="card-title">Doctors with access</div>
        <AccessList items={doctors} setItems={setDoctors} showToast={showToast} />
      </div>
      <div className="card">
        <div className="card-title">Hospital access</div>
        <AccessList items={hospitals} setItems={setHospitals} showToast={showToast} />
      </div>
    </div>
  );
}

// ── UPLOAD RECORD (FIX: real file picker + no input lag) ────
export function UploadRecord({ showToast }) {
  const [type, setType] = useState('Blood test report');
  const [hospital, setHospital] = useState('');
  const [doctor, setDoctor] = useState('');
  const [date, setDate] = useState('');
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef();

  const handleFile = (f) => {
    if (!f) return;
    if (f.size > 10 * 1024 * 1024) { showToast('File too large! Max 10MB'); return; }
    setFile(f);
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, []);

  const onDragOver = useCallback((e) => { e.preventDefault(); setDragOver(true); }, []);
  const onDragLeave = useCallback(() => setDragOver(false), []);

  const handleUpload = () => {
    if (!hospital.trim()) { showToast('Hospital name கொடுங்க'); return; }
    if (!file) { showToast('File select பண்ணுங்க'); return; }
    setUploading(true);
    setTimeout(() => {
      const hash = '#' + Math.random().toString(16).slice(2, 10) + '...' + Math.random().toString(16).slice(2, 6);
      showToast(`✅ "${file.name}" uploaded! Hash: ${hash} — blockchain-ல stored`);
      setFile(null);
      setHospital('');
      setDoctor('');
      setDate('');
      setUploading(false);
    }, 1200);
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Upload record</div>
        <div className="page-sub">Add a new medical record to the blockchain</div>
      </div>
      <div className="card">
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 6 }}>Record type</div>
          <select className="input-field" value={type} onChange={e => setType(e.target.value)}>
            {['Blood test report','Prescription','X-ray / Scan','ECG report','Discharge summary','Lab report'].map(t => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 6 }}>Hospital / Clinic *</div>
          <input
            className="input-field"
            placeholder="e.g. Apollo Hospital, Chennai"
            value={hospital}
            onChange={e => setHospital(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 6 }}>Doctor name</div>
          <input
            className="input-field"
            placeholder="e.g. Dr. Priya Nair"
            value={doctor}
            onChange={e => setDoctor(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 6 }}>Date of report</div>
          <input
            className="input-field"
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>

        {/* Real file picker */}
        <input
          ref={fileRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          style={{ display: 'none' }}
          onChange={e => handleFile(e.target.files[0])}
        />

        <div
          className="upload-zone"
          style={dragOver ? { borderColor: 'var(--blue-500)', background: 'var(--blue-100)' } : {}}
          onClick={() => fileRef.current.click()}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
        >
          {file ? (
            <>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--green-600)" strokeWidth="1.5" strokeLinecap="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <polyline points="9 15 11 17 15 13"/>
              </svg>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--green-600)', marginTop: 8 }}>{file.name}</div>
              <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 3 }}>
                {(file.size / 1024).toFixed(1)} KB · Click to change
              </div>
            </>
          ) : (
            <>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--blue-400)" strokeWidth="1.5" strokeLinecap="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--gray-700)', marginTop: 10 }}>
                Drop file here or click to upload
              </div>
              <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 4 }}>PDF, JPG, PNG · Max 10MB</div>
            </>
          )}
        </div>

        <div style={{ marginTop: 16 }}>
          <button className="btn-outline" onClick={() => { setFile(null); setHospital(''); setDoctor(''); setDate(''); }}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleUpload} disabled={uploading}>
            {uploading ? 'Uploading...' : 'Upload to blockchain'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── EMERGENCY QR (FIX: user data + real QR via API) ─────────
export function EmergencyQR({ showToast, user }) {
  const [qrUrl, setQrUrl] = useState('');
  const [generated, setGenerated] = useState(false);

  const name = user?.name || 'Patient';
  const bloodGroup = user?.bloodGroup || 'Unknown';
  const mobile = user?.mobile || 'Not provided';
  const city = user?.city || '';

  const qrData = encodeURIComponent(
    `LifeChain Emergency Info\nName: ${name}\nBlood Group: ${bloodGroup}\nMobile: ${mobile}\nCity: ${city}`
  );

  const generateQR = () => {
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrData}`;
    setQrUrl(url);
    setGenerated(true);
    showToast('QR code generated! உங்க info ready.');
  };

  const downloadQR = () => {
    const link = document.createElement('a');
    link.href = qrUrl;
    link.download = `lifechain-emergency-qr-${name.replace(/\s+/g, '-')}.png`;
    link.click();
    showToast('QR downloaded!');
  };

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Emergency QR</div>
        <div className="page-sub">Scan this QR for instant access to basic health info</div>
      </div>
      <div className="card">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 24 }}>
          <div style={{ fontSize: 13, color: 'var(--gray-500)', textAlign: 'center' }}>
            In emergency, any doctor can scan this QR<br />to see your critical health info
          </div>

          {/* QR Display */}
          <div style={{ width: 200, height: 200, border: '2px solid var(--gray-200)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '16px 0', background: 'white', overflow: 'hidden' }}>
            {generated && qrUrl ? (
              <img src={qrUrl} alt="Emergency QR" width={190} height={190} style={{ borderRadius: 12 }} />
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--gray-400)' }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
                  <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/>
                  <line x1="14" y1="14" x2="14" y2="14"/><line x1="17" y1="14" x2="17" y2="14"/>
                  <line x1="20" y1="14" x2="20" y2="14"/><line x1="14" y1="17" x2="14" y2="17"/>
                  <line x1="17" y1="17" x2="20" y2="17"/><line x1="14" y1="20" x2="17" y2="20"/>
                  <line x1="20" y1="20" x2="20" y2="20"/>
                </svg>
                <div style={{ fontSize: 11, marginTop: 6 }}>Click Generate</div>
              </div>
            )}
          </div>

          {/* User info card */}
          <div style={{ background: 'var(--blue-50)', border: '1px solid var(--blue-100)', borderRadius: 10, padding: '12px 20px', width: '100%', maxWidth: 320, marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--gray-900)', marginBottom: 8 }}>
              Emergency info visible to scanner:
            </div>
            <div style={{ fontSize: 12, color: 'var(--gray-500)', lineHeight: 2 }}>
              Name: <strong style={{ color: 'var(--gray-900)' }}>{name}</strong><br />
              Blood group: <strong style={{ color: 'var(--gray-900)' }}>{bloodGroup}</strong><br />
              Mobile: <strong style={{ color: 'var(--gray-900)' }}>{mobile}</strong><br />
              City: <strong style={{ color: 'var(--gray-900)' }}>{city || '—'}</strong>
            </div>
            {(!user?.bloodGroup || !user?.mobile) && (
              <div style={{ marginTop: 8, fontSize: 11, color: 'var(--amber-600)', background: 'var(--amber-100)', borderRadius: 6, padding: '5px 8px' }}>
                ⚠️ Profile-ல blood group / mobile add பண்ணினா QR-ல automatically வருது
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn-outline" onClick={generateQR}>
              {generated ? '🔄 Regenerate QR' : '✨ Generate QR'}
            </button>
            {generated && (
              <button className="btn-primary" onClick={downloadQR}>
                ⬇️ Download QR
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── BLOCKCHAIN LOG ──────────────────────────────────────────
const LOG = [
  { color: 'var(--green-600)', title: 'Block #10482 — Record uploaded', detail: 'Blood test · Apollo Hospital · 12 Mar 2026, 10:41 AM', hash: '#bc7f3a91d4e2f1...e291', status: 'Verified', statusColor: 'var(--green-600)' },
  { color: 'var(--blue-500)', title: 'Block #10481 — Access granted', detail: 'Dr. Rajan Kumar requested ECG access · Patient approved · 11 Mar 2026', hash: '#f71c02b3da9e...aa19', status: 'Verified', statusColor: 'var(--green-600)' },
  { color: 'var(--amber-600)', title: 'Block #10479 — Prescription stored', detail: 'Dr. Priya Nair · Metformin 500mg · 10 Mar 2026', hash: '#a02c1b774f3e...ff84', status: 'Verified', statusColor: 'var(--green-600)' },
  { color: 'var(--blue-400)', title: 'Block #10441 — Access revoked', detail: 'Patient revoked Fortis Hospital access · 20 Feb 2026', hash: '#cc91da3b0012...f110', status: 'Verified', statusColor: 'var(--green-600)' },
  { color: 'var(--gray-400)', title: 'Block #10001 — Account created', detail: 'Patient onboarded · 15 Jan 2026', hash: '#0019cc7f4a1b...bc01', status: 'Genesis block', statusColor: 'var(--blue-500)' },
];

export function BlockchainLog() {
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Blockchain log</div>
        <div className="page-sub">Immutable audit trail — every action recorded forever</div>
      </div>
      <div className="card">
        {LOG.map((l, i) => (
          <div className="chain-item" key={i}>
            <div className="chain-left">
              <div className="chain-dot" style={{ background: l.color }} />
              {i < LOG.length - 1 && <div className="chain-line" />}
            </div>
            <div className="chain-body">
              <div className="chain-title">{l.title}</div>
              <div className="chain-detail">{l.detail}</div>
              <div className="chain-hash">
                {l.hash} · <span style={{ color: l.statusColor, fontWeight: 500 }}>{l.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AccessControl;
