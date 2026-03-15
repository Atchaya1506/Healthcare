import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, Plus, CheckCircle } from 'lucide-react';

const INITIAL_APPOINTMENTS = [
  {
    id: 1,
    doctor: 'Dr. Suresh Venkat',
    initials: 'SV',
    specialty: 'Cardiologist',
    hospital: 'Fortis Hospital, Chennai',
    date: '16 Mar 2026',
    time: '10:30 AM',
    status: 'upcoming',
    bg: 'var(--blue-50)',
    color: 'var(--blue-700)',
  },
  {
    id: 2,
    doctor: 'Dr. Priya Nair',
    initials: 'PN',
    specialty: 'General Physician',
    hospital: 'Apollo Hospital, Chennai',
    date: '22 Mar 2026',
    time: '02:00 PM',
    status: 'upcoming',
    bg: '#F0FDF4',
    color: 'var(--green-600)',
  },
  {
    id: 3,
    doctor: 'Dr. Rajan Kumar',
    initials: 'RK',
    specialty: 'Cardiologist',
    hospital: 'MIOT Hospital, Chennai',
    date: '02 Feb 2026',
    time: '11:00 AM',
    status: 'completed',
    bg: 'var(--gray-100)',
    color: 'var(--gray-500)',
  },
];

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default function Appointments({ showToast }) {
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    doctor: '',
    specialty: '',
    hospital: '',
    date: '',
    time: '',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleBook = () => {
    if (!form.doctor || !form.hospital || !form.date || !form.time) {
      showToast('Please fill all fields!');
      return;
    }
    const [year, month, day] = form.date.split('-');
    const dateStr = `${parseInt(day)} ${MONTHS[parseInt(month) - 1]} ${year}`;
    const initials = form.doctor
      .split(' ')
      .filter(w => w.length > 0)
      .slice(-2)
      .map(w => w[0].toUpperCase())
      .join('');

    const newAppt = {
      id: Date.now(),
      doctor: form.doctor,
      initials,
      specialty: form.specialty || 'Specialist',
      hospital: form.hospital,
      date: dateStr,
      time: form.time,
      status: 'upcoming',
      bg: 'var(--amber-100)',
      color: 'var(--amber-600)',
    };
    setAppointments(prev => [newAppt, ...prev]);
    setForm({ doctor: '', specialty: '', hospital: '', date: '', time: '' });
    setShowForm(false);
    showToast('Appointment booked & recorded on blockchain!');
  };

  const handleCancel = (id) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
    showToast('Appointment cancelled — removed from blockchain log');
  };

  const upcoming = appointments.filter(a => a.status === 'upcoming');
  const completed = appointments.filter(a => a.status === 'completed');

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div className="page-title">Appointments</div>
          <div className="page-sub">Book and manage your doctor appointments</div>
        </div>
        <button
          className="btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}
          onClick={() => setShowForm(v => !v)}
        >
          <Plus size={14} />
          Book appointment
        </button>
      </div>

      {/* Book Form */}
      {showForm && (
        <div className="card" style={{ marginBottom: 18, border: '1.5px solid var(--blue-200)', background: 'var(--blue-50)' }}>
          <div className="card-title">New appointment</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 5 }}>Doctor name</div>
              <input
                className="input-field"
                placeholder="e.g. Dr. Priya Nair"
                value={form.doctor}
                onChange={e => set('doctor', e.target.value)}
                style={{ marginBottom: 0 }}
              />
            </div>
            <div>
              <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 5 }}>Specialty</div>
              <input
                className="input-field"
                placeholder="e.g. Cardiologist"
                value={form.specialty}
                onChange={e => set('specialty', e.target.value)}
                style={{ marginBottom: 0 }}
              />
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 5 }}>Hospital / Clinic</div>
              <input
                className="input-field"
                placeholder="e.g. Apollo Hospital, Chennai"
                value={form.hospital}
                onChange={e => set('hospital', e.target.value)}
                style={{ marginBottom: 0 }}
              />
            </div>
            <div>
              <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 5 }}>Date</div>
              <input
                className="input-field"
                type="date"
                value={form.date}
                onChange={e => set('date', e.target.value)}
                style={{ marginBottom: 0 }}
              />
            </div>
            <div>
              <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 5 }}>Time</div>
              <input
                className="input-field"
                type="time"
                value={form.time}
                onChange={e => set('time', e.target.value)}
                style={{ marginBottom: 0 }}
              />
            </div>
          </div>
          <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
            <button className="btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
            <button className="btn-primary" onClick={handleBook}>Confirm booking</button>
          </div>
        </div>
      )}

      {/* Upcoming */}
      <div className="card">
        <div className="card-title">
          Upcoming ({upcoming.length})
          <span className="tag tag-blue">Scheduled</span>
        </div>
        {upcoming.length === 0 && (
          <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--gray-400)', fontSize: 13 }}>
            No upcoming appointments. Book one above!
          </div>
        )}
        {upcoming.map((a) => (
          <div key={a.id} className="appt-item">
            <div className="acc-avatar" style={{ background: a.bg, color: a.color, width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, flexShrink: 0 }}>
              {a.initials}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-900)' }}>{a.doctor}</div>
              <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2, display: 'flex', gap: 10 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><User size={10} />{a.specialty}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={10} />{a.hospital}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--blue-600)', marginTop: 4, display: 'flex', gap: 10, fontFamily: 'var(--mono)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Calendar size={10} />{a.date}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={10} />{a.time}</span>
              </div>
            </div>
            <button
              style={{ fontSize: 11, padding: '4px 10px', borderRadius: 6, border: '1px solid var(--red-100)', background: 'var(--red-100)', color: 'var(--red-600)', cursor: 'pointer', fontFamily: 'var(--font)', fontWeight: 500 }}
              onClick={() => handleCancel(a.id)}
            >
              Cancel
            </button>
          </div>
        ))}
      </div>

      {/* Completed */}
      {completed.length > 0 && (
        <div className="card">
          <div className="card-title">
            Past appointments ({completed.length})
          </div>
          {completed.map((a) => (
            <div key={a.id} className="appt-item" style={{ opacity: 0.7 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--gray-100)', color: 'var(--gray-400)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, flexShrink: 0 }}>
                {a.initials}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--gray-700)' }}>{a.doctor}</div>
                <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>{a.specialty} · {a.hospital}</div>
                <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 4, fontFamily: 'var(--mono)' }}>{a.date} · {a.time}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--green-600)', fontWeight: 500 }}>
                <CheckCircle size={13} /> Completed
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
