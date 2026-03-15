import React, { useState, useCallback, memo } from 'react';

const LANGUAGES = ['Tamil', 'Hindi', 'Bengali', 'Arabic', 'English'];
const BLOOD_GROUPS = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'Unknown'];
const STATES = ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Telangana', 'Maharashtra', 'Delhi', 'West Bengal', 'Gujarat', 'Rajasthan', 'Other'];

// Memoized input — re-render only when its own value changes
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

const SelectInput = memo(({ value, onChange, children }) => (
  <select style={s.input} value={value} onChange={onChange}>
    {children}
  </select>
));

export default function PatientRegisterPage({ onRegistered, onBack }) {
  // Each field is its own state — no cursor jump!
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [mobile, setMobile] = useState('');
  const [language, setLanguage] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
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

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = 'Patient name required';
    if (!dob) e.dob = 'Date of birth required';
    if (!gender) e.gender = 'Gender select பண்ணுங்க';
    if (!bloodGroup) e.bloodGroup = 'Blood group select பண்ணுங்க';
    if (!email.trim()) e.email = 'Email required';
    if (!password || password.length < 6) e.password = 'Password min 6 characters';
    if (password !== confirmPassword) e.confirmPassword = 'Passwords match ஆகல';
    if (!address.trim()) e.address = 'Address required';
    if (!pincode.trim()) e.pincode = 'Pincode required';
    if (!city.trim()) e.city = 'City required';
    if (!stateVal) e.state = 'State select பண்ணுங்க';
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
        name, dob, gender, mobile, language, bloodGroup,
        email, password, aadhaar, address, pincode,
        city, state: stateVal, role: 'patient', id: Date.now(),
      };
      localStorage.setItem('lc_users', JSON.stringify([...users, newUser]));
      onRegistered(newUser);
    }, 800);
  };

  const onNameChange = useCallback(e => setName(e.target.value), []);
  const onDobChange = useCallback(e => setDob(e.target.value), []);
  const onMobileChange = useCallback(e => setMobile(e.target.value), []);
  const onEmailChange = useCallback(e => setEmail(e.target.value), []);
  const onPasswordChange = useCallback(e => setPassword(e.target.value), []);
  const onConfirmChange = useCallback(e => setConfirmPassword(e.target.value), []);
  const onAadhaarChange = useCallback(e => setAadhaar(e.target.value), []);
  const onAddressChange = useCallback(e => setAddress(e.target.value), []);
  const onPincodeChange = useCallback(e => setPincode(e.target.value), []);
  const onCityChange = useCallback(e => setCity(e.target.value), []);

  return (
    <div style={s.bg}>
      <div style={s.card}>
        {/* Logo */}
        <div style={s.logoRow}>
          <div style={s.logoIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div style={s.appName}>LifeChain</div>
        </div>

        <div style={s.header}>
          <div style={s.badge}>🏥 Patient Registration</div>
          <div style={s.title}>Create your health account</div>
          <div style={s.sub}>உங்க details fill பண்ணுங்க</div>
        </div>

        {/* Personal Info */}
        <div style={s.section}>Personal Information</div>

        <Field label="Patient Name" required error={errors.name}>
          <TextInput value={name} onChange={onNameChange} placeholder="Full name" />
        </Field>

        <div style={s.row}>
          <Field label="Date of Birth" required error={errors.dob}>
            <TextInput type="date" value={dob} onChange={onDobChange} />
          </Field>
          <Field label="Gender" required error={errors.gender}>
            <div style={s.radioRow}>
              {['Male', 'Female', 'Other'].map(g => (
                <label key={g} style={s.radioLabel}>
                  <input
                    type="radio"
                    name="pat_gender"
                    checked={gender === g}
                    onChange={() => setGender(g)}
                    style={{ marginRight: 4 }}
                  />
                  {g}
                </label>
              ))}
            </div>
          </Field>
        </div>

        <div style={s.row}>
          <Field label="Mobile">
            <TextInput value={mobile} onChange={onMobileChange} placeholder="+91 XXXXX XXXXX" />
          </Field>
          <Field label="Language Preference">
            <SelectInput value={language} onChange={e => setLanguage(e.target.value)}>
              <option value="">Select Language</option>
              {LANGUAGES.map(l => <option key={l}>{l}</option>)}
            </SelectInput>
          </Field>
        </div>

        <Field label="Blood Group" required error={errors.bloodGroup}>
          <SelectInput value={bloodGroup} onChange={e => setBloodGroup(e.target.value)}>
            <option value="">Select Blood Group</option>
            {BLOOD_GROUPS.map(b => <option key={b}>{b}</option>)}
          </SelectInput>
        </Field>

        {/* Account */}
        <div style={s.section}>Account Details</div>

        <Field label="Email" required error={errors.email}>
          <TextInput type="email" value={email} onChange={onEmailChange} placeholder="you@example.com" />
        </Field>

        <div style={s.row}>
          <Field label="Password" required error={errors.password}>
            <TextInput type="password" value={password} onChange={onPasswordChange} placeholder="Min 6 characters" />
          </Field>
          <Field label="Confirm Password" required error={errors.confirmPassword}>
            <TextInput type="password" value={confirmPassword} onChange={onConfirmChange} placeholder="Repeat password" />
          </Field>
        </div>

        {/* ID Proof */}
        <div style={s.section}>ID Proof</div>
        <div style={s.infoBox}>
          The ID proof shown by the patient for verification should be the same as the one selected during registration.
        </div>
        <Field label="Aadhaar Number">
          <TextInput value={aadhaar} onChange={onAadhaarChange} placeholder="XXXX XXXX XXXX" maxLength={14} />
        </Field>

        {/* Address */}
        <div style={s.section}>Current / Communication Address</div>

        <Field label="Address" required error={errors.address}>
          <textarea
            style={{ ...s.input, resize: 'vertical', minHeight: 70 }}
            placeholder="Door No, Street, Area"
            value={address}
            onChange={onAddressChange}
          />
        </Field>

        <div style={s.row3}>
          <Field label="Pincode" required error={errors.pincode}>
            <TextInput value={pincode} onChange={onPincodeChange} placeholder="600001" maxLength={6} />
          </Field>
          <Field label="City" required error={errors.city}>
            <TextInput value={city} onChange={onCityChange} placeholder="Chennai" />
          </Field>
          <Field label="State" required error={errors.state}>
            <SelectInput value={stateVal} onChange={e => setStateVal(e.target.value)}>
              <option value="">Select State</option>
              {STATES.map(st => <option key={st}>{st}</option>)}
            </SelectInput>
          </Field>
        </div>

        <button style={s.btn} onClick={handleSubmit} disabled={loading}>
          {loading ? 'Creating account...' : 'Create Patient Account'}
        </button>

        <button style={s.backBtn} onClick={onBack}>← Back</button>
      </div>
    </div>
  );
}

const s = {
  bg: { minHeight: '100vh', background: 'linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans', sans-serif", padding: 24 },
  card: { background: 'white', borderRadius: 20, padding: '32px 36px', width: '100%', maxWidth: 580, boxShadow: '0 4px 32px rgba(0,0,0,0.08)', border: '1px solid #E2E8F0' },
  logoRow: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 },
  logoIcon: { width: 34, height: 34, background: '#2563EB', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  appName: { fontSize: 18, fontWeight: 700, color: '#0F172A' },
  header: { marginBottom: 22 },
  badge: { display: 'inline-block', background: '#EFF6FF', color: '#2563EB', fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 20, marginBottom: 8 },
  title: { fontSize: 20, fontWeight: 700, color: '#0F172A', letterSpacing: '-0.3px' },
  sub: { fontSize: 12, color: '#94A3B8', marginTop: 3 },
  section: { fontSize: 11, fontWeight: 700, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.8px', borderBottom: '1px solid #EFF6FF', paddingBottom: 6, marginBottom: 14, marginTop: 20 },
  label: { fontSize: 12, fontWeight: 600, color: '#334155', marginBottom: 6 },
  input: { width: '100%', padding: '9px 12px', border: '1.5px solid #E2E8F0', borderRadius: 8, fontSize: 13, fontFamily: "'DM Sans', sans-serif", color: '#0F172A', boxSizing: 'border-box', outline: 'none' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  row3: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 },
  radioRow: { display: 'flex', gap: 16, alignItems: 'center', padding: '9px 12px', border: '1.5px solid #E2E8F0', borderRadius: 8 },
  radioLabel: { display: 'flex', alignItems: 'center', cursor: 'pointer', fontSize: 13, color: '#334155' },
  infoBox: { background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 8, padding: '10px 14px', fontSize: 11, color: '#92400E', marginBottom: 14, lineHeight: 1.5 },
  errMsg: { fontSize: 11, color: '#DC2626', marginTop: 4 },
  btn: { width: '100%', marginTop: 24, padding: '13px', background: '#2563EB', color: 'white', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" },
  backBtn: { marginTop: 12, background: 'none', border: 'none', color: '#94A3B8', fontSize: 13, cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", display: 'block' },
};
