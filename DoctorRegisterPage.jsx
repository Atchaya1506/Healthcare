import React, { useState, useCallback, memo } from 'react';

const SPECIALIZATIONS = ['General Physician', 'Cardiologist', 'Neurologist', 'Orthopedic', 'Pediatrician', 'Dermatologist', 'Gynecologist', 'Oncologist', 'Radiologist', 'Psychiatrist', 'ENT Specialist', 'Ophthalmologist', 'Other'];
const LANGUAGES = ['Tamil', 'Hindi', 'Bengali', 'Arabic', 'English', 'Telugu', 'Kannada', 'Malayalam'];
const STATES = ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Telangana', 'Maharashtra', 'Delhi', 'West Bengal', 'Gujarat', 'Rajasthan', 'Other'];
const EXP_OPTIONS = ['0-2 years', '3-5 years', '6-10 years', '11-15 years', '15+ years'];

const Field = memo(({ label, required, error, children }) => (
  <div style={{ marginBottom: 14 }}>
    <div style={s.label}>{label}{required && <span style={{ color: '#DC2626' }}> *</span>}</div>
    {children}
    {error && <div style={s.errMsg}>{error}</div>}
  </div>
));

const TextInput = memo(({ value, onChange, placeholder, type = 'text', maxLength }) => (
  <input
    style={s.input}
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={onChange}
    maxLength={maxLength}
    autoComplete="off"
  />
));

export default function DoctorRegisterPage({ onRegistered, onBack }) {
  // Each field — own state
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [mobile, setMobile] = useState('');
  const [qualification, setQualification] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [licenseNo, setLicenseNo] = useState('');
  const [hospital, setHospital] = useState('');
  const [hospitalCity, setHospitalCity] = useState('');
  const [experience, setExperience] = useState('');
  const [languages, setLanguages] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const toggleLang = useCallback((lang) => {
    setLanguages(prev =>
      prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
    );
  }, []);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Name required';
    if (!dob) e.dob = 'DOB required';
    if (!gender) e.gender = 'Gender required';
    if (!email.trim()) e.email = 'Email required';
    if (!password || password.length < 6) e.password = 'Min 6 characters';
    if (password !== confirmPassword) e.confirmPassword = 'Passwords match ஆகல';
    if (!specialization) e.specialization = 'Specialization required';
    if (!licenseNo.trim()) e.licenseNo = 'License No required';
    if (!hospital.trim()) e.hospital = 'Hospital required';
    if (!address.trim()) e.address = 'Address required';
    if (!pincode.trim()) e.pincode = 'Pincode required';
    if (!city.trim()) e.city = 'City required';
    if (!stateVal) e.state = 'State required';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;
    setLoading(true);
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('lc_users') || '[]');
      if (users.find(u => u.email === email)) {
        setErrors({ email: 'இந்த email already registered' });
        setLoading(false);
        return;
      }
      const newUser = {
        name, dob, gender, mobile, qualification, specialization,
        licenseNo, hospital, hospitalCity, experience, languages,
        email, password, aadhaar, address, pincode,
        city, state: stateVal, role: 'doctor', id: Date.now(),
      };
      localStorage.setItem('lc_users', JSON.stringify([...users, newUser]));
      onRegistered(newUser);
    }, 800);
  };

  return (
    <div style={s.bg}>
      <div style={s.card}>
        <div style={s.logoRow}>
          <div style={s.logoIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div style={s.appName}>LifeChain</div>
        </div>

        <div style={s.header}>
          <div style={{ ...s.badge, background: '#F0FDF4', color: '#16A34A' }}>👨‍⚕️ Doctor Registration</div>
          <div style={s.title}>Create your doctor account</div>
          <div style={s.sub}>உங்க professional details fill பண்ணுங்க</div>
        </div>

        <div style={{ ...s.section, color: '#16A34A', borderBottomColor: '#F0FDF4' }}>Personal Information</div>

        <Field label="Full Name" required error={errors.name}>
          <TextInput value={name} onChange={useCallback(e => setName(e.target.value), [])} placeholder="Dr. First Last" />
        </Field>

        <div style={s.row}>
          <Field label="Date of Birth" required error={errors.dob}>
            <TextInput type="date" value={dob} onChange={useCallback(e => setDob(e.target.value), [])} />
          </Field>
          <Field label="Gender" required error={errors.gender}>
            <div style={s.radioRow}>
              {['Male', 'Female', 'Other'].map(g => (
                <label key={g} style={s.radioLabel}>
                  <input type="radio" name="dr_gender" checked={gender === g} onChange={() => setGender(g)} style={{ marginRight: 4 }} />
                  {g}
                </label>
              ))}
            </div>
          </Field>
        </div>

        <div style={s.row}>
          <Field label="Mobile">
            <TextInput value={mobile} onChange={useCallback(e => setMobile(e.target.value), [])} placeholder="+91 XXXXX XXXXX" />
          </Field>
          <Field label="Qualification">
            <TextInput value={qualification} onChange={useCallback(e => setQualification(e.target.value), [])} placeholder="e.g. MBBS, MD" />
          </Field>
        </div>

        <div style={{ ...s.section, color: '#16A34A', borderBottomColor: '#F0FDF4' }}>Professional Details</div>

        <div style={s.row}>
          <Field label="Specialization" required error={errors.specialization}>
            <select style={s.input} value={specialization} onChange={e => setSpecialization(e.target.value)}>
              <option value="">Select Specialization</option>
              {SPECIALIZATIONS.map(sp => <option key={sp}>{sp}</option>)}
            </select>
          </Field>
          <Field label="Medical License No" required error={errors.licenseNo}>
            <TextInput value={licenseNo} onChange={useCallback(e => setLicenseNo(e.target.value), [])} placeholder="TN-MCI-XXXXX" />
          </Field>
        </div>

        <div style={s.row}>
          <Field label="Hospital / Clinic" required error={errors.hospital}>
            <TextInput value={hospital} onChange={useCallback(e => setHospital(e.target.value), [])} placeholder="e.g. Apollo Hospital" />
          </Field>
          <Field label="Hospital City">
            <TextInput value={hospitalCity} onChange={useCallback(e => setHospitalCity(e.target.value), [])} placeholder="e.g. Chennai" />
          </Field>
        </div>

        <div style={s.row}>
          <Field label="Years of Experience">
            <select style={s.input} value={experience} onChange={e => setExperience(e.target.value)}>
              <option value="">Select Experience</option>
              {EXP_OPTIONS.map(ex => <option key={ex}>{ex}</option>)}
            </select>
          </Field>
          <div />
        </div>

        <Field label="Languages Spoken">
          <div style={s.checkRow}>
            {LANGUAGES.map(lang => (
              <label key={lang} style={s.checkLabel}>
                <input type="checkbox" checked={languages.includes(lang)} onChange={() => toggleLang(lang)} style={{ marginRight: 4 }} />
                {lang}
              </label>
            ))}
          </div>
        </Field>

        <div style={{ ...s.section, color: '#16A34A', borderBottomColor: '#F0FDF4' }}>Account Details</div>

        <Field label="Email" required error={errors.email}>
          <TextInput type="email" value={email} onChange={useCallback(e => setEmail(e.target.value), [])} placeholder="doctor@hospital.com" />
        </Field>

        <div style={s.row}>
          <Field label="Password" required error={errors.password}>
            <TextInput type="password" value={password} onChange={useCallback(e => setPassword(e.target.value), [])} placeholder="Min 6 characters" />
          </Field>
          <Field label="Confirm Password" required error={errors.confirmPassword}>
            <TextInput type="password" value={confirmPassword} onChange={useCallback(e => setConfirmPassword(e.target.value), [])} placeholder="Repeat password" />
          </Field>
        </div>

        <div style={{ ...s.section, color: '#16A34A', borderBottomColor: '#F0FDF4' }}>ID Proof</div>
        <div style={s.infoBox}>The ID proof shown for verification should be the same as the one selected during registration.</div>

        <Field label="Aadhaar Number">
          <TextInput value={aadhaar} onChange={useCallback(e => setAadhaar(e.target.value), [])} placeholder="XXXX XXXX XXXX" maxLength={14} />
        </Field>

        <div style={{ ...s.section, color: '#16A34A', borderBottomColor: '#F0FDF4' }}>Current / Communication Address</div>

        <Field label="Address" required error={errors.address}>
          <textarea
            style={{ ...s.input, resize: 'vertical', minHeight: 70 }}
            placeholder="Door No, Street, Area"
            value={address}
            onChange={useCallback(e => setAddress(e.target.value), [])}
          />
        </Field>

        <div style={s.row3}>
          <Field label="Pincode" required error={errors.pincode}>
            <TextInput value={pincode} onChange={useCallback(e => setPincode(e.target.value), [])} placeholder="600001" maxLength={6} />
          </Field>
          <Field label="City" required error={errors.city}>
            <TextInput value={city} onChange={useCallback(e => setCity(e.target.value), [])} placeholder="Chennai" />
          </Field>
          <Field label="State" required error={errors.state}>
            <select style={s.input} value={stateVal} onChange={e => setStateVal(e.target.value)}>
              <option value="">Select State</option>
              {STATES.map(st => <option key={st}>{st}</option>)}
            </select>
          </Field>
        </div>

        <button style={{ ...s.btn, background: '#16A34A' }} onClick={handleSubmit} disabled={loading}>
          {loading ? 'Creating account...' : 'Create Doctor Account'}
        </button>
        <button style={s.backBtn} onClick={onBack}>← Back</button>
      </div>
    </div>
  );
}

const s = {
  bg: { minHeight: '100vh', background: 'linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif", padding: 24 },
  card: { background: 'white', borderRadius: 20, padding: '32px 36px', width: '100%', maxWidth: 600, boxShadow: '0 4px 32px rgba(0,0,0,0.08)', border: '1px solid #E2E8F0' },
  logoRow: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 },
  logoIcon: { width: 34, height: 34, background: '#2563EB', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  appName: { fontSize: 18, fontWeight: 700, color: '#0F172A' },
  header: { marginBottom: 22 },
  badge: { display: 'inline-block', fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 20, marginBottom: 8 },
  title: { fontSize: 20, fontWeight: 700, color: '#0F172A' },
  sub: { fontSize: 12, color: '#94A3B8', marginTop: 3 },
  section: { fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', borderBottom: '1px solid #F0FDF4', paddingBottom: 6, marginBottom: 14, marginTop: 20 },
  label: { fontSize: 12, fontWeight: 600, color: '#334155', marginBottom: 6 },
  input: { width: '100%', padding: '9px 12px', border: '1.5px solid #E2E8F0', borderRadius: 8, fontSize: 13, fontFamily: "'DM Sans', sans-serif", color: '#0F172A', boxSizing: 'border-box', outline: 'none' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  row3: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 },
  radioRow: { display: 'flex', gap: 14, alignItems: 'center', padding: '9px 12px', border: '1.5px solid #E2E8F0', borderRadius: 8 },
  radioLabel: { display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: 13 },
  checkRow: { display: 'flex', flexWrap: 'wrap', gap: 10, padding: '10px 12px', border: '1.5px solid #E2E8F0', borderRadius: 8 },
  checkLabel: { display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: 12, color: '#334155' },
  infoBox: { background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 8, padding: '10px 14px', fontSize: 11, color: '#92400E', marginBottom: 14, lineHeight: 1.5 },
  errMsg: { fontSize: 11, color: '#DC2626', marginTop: 4 },
  btn: { width: '100%', marginTop: 24, padding: '13px', color: 'white', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
  backBtn: { marginTop: 12, background: 'none', border: 'none', color: '#94A3B8', fontSize: 13, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", display: 'block' },
};
