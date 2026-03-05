import React, { useEffect, useState } from 'react';
import { patientAxios } from '../api';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [date, setDate] = useState('');
  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsMsg, setSlotsMsg] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [reason, setReason] = useState('');
  const [booking, setBooking] = useState(false);
  const [bookMsg, setBookMsg] = useState({ type:'', text:'' });

  useEffect(() => {
    setLoading(true);
    const params = search ? `?specialization=${search}` : '';
    patientAxios.get(`/api/patient/doctors/${params}`)
      .then(r => setDoctors(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search]);

  const fetchSlots = async (doctorId, dateVal) => {
    if (!dateVal) return;
    setSlotsLoading(true);
    setSlots([]); setSlotsMsg(''); setSelectedSlot('');
    try {
      const r = await patientAxios.get(`/api/patient/doctors/${doctorId}/availability/?date=${dateVal}`);
      if (!r.data.available_slots?.length) {
        setSlotsMsg(r.data.message || 'No available slots for this date.');
      } else {
        setSlots(r.data.available_slots);
      }
    } catch { setSlotsMsg('Failed to load slots.'); }
    finally { setSlotsLoading(false); }
  };

  const handleDateChange = (e) => {
    setDate(e.target.value);
    if (selected) fetchSlots(selected.id, e.target.value);
  };

  const handleBook = async () => {
    if (!selectedSlot || !date) return;
    setBooking(true); setBookMsg({ type:'', text:'' });
    try {
      await patientAxios.post('/api/patient/appointments/', {
        doctor: selected.id,
        appointment_date: date,
        appointment_time: selectedSlot,
        reason,
      });
      setBookMsg({ type:'success', text:'✓ Appointment booked successfully!' });
      setSlots(prev => prev.filter(s => s.start !== selectedSlot));
      setSelectedSlot(''); setReason('');
      setTimeout(() => setBookMsg({ type:'', text:'' }), 5000);
    } catch (err) {
      const d = err.response?.data;
      setBookMsg({ type:'error', text: typeof d === 'object' ? Object.values(d).flat().join(', ') : 'Booking failed.' });
    } finally { setBooking(false); }
  };

  // Initials fallback for avatar
  const getInitials = (name) => name ? name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2) : 'DR';

  const today = new Date().toISOString().split('T')[0];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .doc-title { font-family:'Syne',sans-serif; font-size:24px; font-weight:700; color:#fff; margin-bottom:4px; }
        .doc-sub { color:#6b7280; font-size:14px; margin-bottom:24px; }

        .doc-search {
          width:100%; max-width:400px;
          background:#0c1120; border:1px solid rgba(99,179,237,0.12);
          border-radius:10px; padding:11px 16px;
          color:#e8eaf0; font-size:14px;
          font-family:'DM Sans',sans-serif; outline:none;
          transition:border-color 0.2s; margin-bottom:28px; display:block;
        }
        .doc-search:focus { border-color:rgba(79,195,247,0.4); }
        .doc-search::placeholder { color:#4a5568; }

        .doc-grid {
          display:grid;
          grid-template-columns:repeat(auto-fill, minmax(220px, 1fr));
          gap:20px;
        }

        /* ── Doctor Card ── */
        .doc-card {
          background:#0c1120;
          border:1px solid rgba(99,179,237,0.08);
          border-radius:18px;
          padding:24px 20px 20px;
          display:flex; flex-direction:column; align-items:center;
          text-align:center;
          transition:all 0.2s; cursor:pointer;
          position:relative;
        }
        .doc-card:hover { border-color:rgba(79,195,247,0.28); transform:translateY(-3px); box-shadow:0 8px 32px rgba(0,0,0,0.3); }
        .doc-card.active { border-color:#4fc3f7; box-shadow:0 0 0 2px rgba(79,195,247,0.15); }

        /* Circle image at top center */
        .doc-avatar-wrap {
          width:88px; height:88px;
          border-radius:50%;
          border:3px solid rgba(79,195,247,0.25);
          overflow:hidden;
          margin-bottom:14px;
          background:#141c30;
          flex-shrink:0;
          box-shadow:0 4px 16px rgba(0,0,0,0.4);
        }
        .doc-avatar-img {
          width:100%; height:100%;
          object-fit:cover; display:block;
        }
        .doc-avatar-fallback {
          width:100%; height:100%;
          display:flex; align-items:center; justify-content:center;
          font-family:'Syne',sans-serif; font-size:26px; font-weight:700;
          color:#4fc3f7;
          background:linear-gradient(135deg,rgba(79,195,247,0.15),rgba(79,195,247,0.03));
        }

        .doc-name { font-family:'Syne',sans-serif; font-size:15px; font-weight:700; color:#fff; margin-bottom:6px; line-height:1.3; }
        .doc-spec-badge {
          display:inline-block; padding:3px 10px;
          background:rgba(79,195,247,0.1); border:1px solid rgba(79,195,247,0.2);
          border-radius:20px; font-size:11px; color:#4fc3f7;
          letter-spacing:0.4px; margin-bottom:14px;
        }

        .doc-meta { display:flex; gap:18px; justify-content:center; margin-bottom:16px; }
        .doc-meta-item { text-align:center; }
        .doc-meta-val { font-family:'Syne',sans-serif; font-size:15px; font-weight:700; color:#e8eaf0; }
        .doc-meta-lbl { font-size:10px; color:#6b7280; margin-top:1px; letter-spacing:0.3px; }

        .doc-divider { width:100%; height:1px; background:rgba(99,179,237,0.06); margin-bottom:14px; }

        .doc-days { font-size:11px; color:#4a5568; margin-bottom:14px; line-height:1.5; }

        .doc-book-btn {
          width:100%; padding:9px 0;
          background:rgba(79,195,247,0.08);
          border:1px solid rgba(79,195,247,0.2);
          border-radius:9px; color:#4fc3f7;
          font-size:13px; font-weight:600;
          cursor:pointer; font-family:'DM Sans',sans-serif;
          transition:all 0.2s;
        }
        .doc-book-btn:hover { background:rgba(79,195,247,0.16); }
        .doc-book-btn.selected { background:rgba(79,195,247,0.2); border-color:#4fc3f7; }

        /* ── Booking Panel ── */
        .doc-panel {
          margin-top:32px;
          background:#0c1120;
          border:1px solid rgba(79,195,247,0.18);
          border-radius:18px; padding:28px;
        }
        .doc-panel-header {
          display:flex; justify-content:space-between; align-items:center;
          margin-bottom:22px;
        }
        .doc-panel-title { font-family:'Syne',sans-serif; font-size:17px; font-weight:700; color:#fff; }
        .doc-panel-close { background:none; border:none; color:#6b7280; font-size:20px; cursor:pointer; line-height:1; padding:0; }
        .doc-panel-close:hover { color:#e8eaf0; }

        .doc-field-label { font-size:11px; color:#9ca3af; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:8px; display:block; }

        .doc-date-input {
          background:#141c30; border:1px solid rgba(99,179,237,0.12);
          border-radius:10px; padding:11px 16px;
          color:#e8eaf0; font-size:14px;
          font-family:'DM Sans',sans-serif; outline:none;
          margin-bottom:22px; transition:border-color 0.2s;
          width:100%; max-width:240px; display:block;
        }
        .doc-date-input:focus { border-color:rgba(79,195,247,0.4); }

        .doc-slots { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:20px; }
        .doc-slot {
          padding:8px 14px; border-radius:8px;
          background:#141c30; border:1px solid rgba(99,179,237,0.1);
          color:#9ca3af; font-size:13px; cursor:pointer; transition:all 0.15s;
        }
        .doc-slot:hover { border-color:rgba(79,195,247,0.3); color:#e8eaf0; }
        .doc-slot.picked { background:rgba(79,195,247,0.15); border-color:#4fc3f7; color:#4fc3f7; font-weight:600; }

        .doc-reason {
          width:100%; background:#141c30;
          border:1px solid rgba(99,179,237,0.12); border-radius:10px;
          padding:11px 16px; color:#e8eaf0; font-size:14px;
          font-family:'DM Sans',sans-serif; outline:none;
          resize:vertical; min-height:80px; margin-bottom:16px;
          transition:border-color 0.2s;
        }
        .doc-reason:focus { border-color:rgba(79,195,247,0.4); }
        .doc-reason::placeholder { color:#4a5568; }

        .doc-confirm-btn {
          padding:12px 28px; background:#4fc3f7; border:none;
          border-radius:10px; color:#060912;
          font-family:'Syne',sans-serif; font-size:14px; font-weight:700;
          cursor:pointer; transition:opacity 0.2s;
        }
        .doc-confirm-btn:disabled { opacity:0.5; cursor:not-allowed; }

        .doc-msg { padding:11px 14px; border-radius:9px; font-size:13px; margin-bottom:16px; font-weight:500; }
        .doc-msg.success { background:rgba(52,211,153,0.1); color:#34d399; border:1px solid rgba(52,211,153,0.2); }
        .doc-msg.error { background:rgba(248,113,113,0.1); color:#f87171; border:1px solid rgba(248,113,113,0.2); }
        .doc-hint { color:#4a5568; font-size:13px; padding:8px 0; }

        @media(max-width:600px){ .doc-grid{grid-template-columns:1fr 1fr} }
        @media(max-width:400px){ .doc-grid{grid-template-columns:1fr} }
      `}</style>

      <div className="doc-title">Find Doctors</div>
      <div className="doc-sub">Browse available doctors and book your appointment.</div>

      <input
        className="doc-search"
        placeholder="Search by specialization (e.g. Cardiology)..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {loading ? (
        <div className="doc-hint">Loading doctors...</div>
      ) : doctors.length === 0 ? (
        <div className="doc-hint">No doctors found.</div>
      ) : (
        <div className="doc-grid">
          {doctors.map(doc => (
            <div key={doc.id} className={`doc-card ${selected?.id===doc.id?'active':''}`}>

              {/* Circle avatar — image if available, initials fallback */}
              <div className="doc-avatar-wrap">
                {doc.profile_image ? (
                  <img
                    className="doc-avatar-img"
                    src={doc.profile_image}
                    alt={doc.name}
                    onError={e => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                ) : null}
                <div
                  className="doc-avatar-fallback"
                  style={{ display: doc.profile_image ? 'none' : 'flex' }}
                >
                  {getInitials(doc.name)}
                </div>
              </div>

              <div className="doc-name">Dr. {doc.name}</div>
              <span className="doc-spec-badge">{doc.specialization}</span>

              <div className="doc-meta">
                <div className="doc-meta-item">
                  <div className="doc-meta-val">{doc.experience}</div>
                  <div className="doc-meta-lbl">Yrs Exp</div>
                </div>
                <div className="doc-meta-item">
                  <div className="doc-meta-val">₹{doc.fee}</div>
                  <div className="doc-meta-lbl">Fee</div>
                </div>
              </div>

              <div className="doc-divider" />
              <div className="doc-days">🗓 {doc.available_days?.replace(/,/g, ' · ')}</div>

              <button
                className={`doc-book-btn ${selected?.id===doc.id?'selected':''}`}
                onClick={() => {
                  setSelected(doc);
                  setSlots([]); setDate(''); setSelectedSlot('');
                  setBookMsg({ type:'', text:'' }); setSlotsMsg('');
                  setTimeout(() => document.getElementById('booking-panel')?.scrollIntoView({ behavior:'smooth' }), 100);
                }}
              >
                {selected?.id===doc.id ? '✓ Selected' : '+ Book Appointment'}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Booking Panel */}
      {selected && (
        <div className="doc-panel" id="booking-panel">
          <div className="doc-panel-header">
            <div className="doc-panel-title">Book with Dr. {selected.name}</div>
            <button className="doc-panel-close" onClick={() => setSelected(null)}>✕</button>
          </div>

          {bookMsg.text && <div className={`doc-msg ${bookMsg.type}`}>{bookMsg.text}</div>}

          <label className="doc-field-label">Select a date</label>
          <input
            type="date" className="doc-date-input"
            value={date} min={today}
            onChange={handleDateChange}
          />

          {slotsLoading && <div className="doc-hint">Checking availability...</div>}
          {!slotsLoading && slotsMsg && <div className="doc-hint">{slotsMsg}</div>}

          {slots.length > 0 && (
            <>
              <label className="doc-field-label">Available time slots</label>
              <div className="doc-slots">
                {slots.map(slot => (
                  <div
                    key={slot.start}
                    className={`doc-slot ${selectedSlot===slot.start?'picked':''}`}
                    onClick={() => setSelectedSlot(slot.start)}
                  >
                    {slot.start} – {slot.end}
                  </div>
                ))}
              </div>
            </>
          )}

          {selectedSlot && (
            <>
              <label className="doc-field-label">Reason for visit (optional)</label>
              <textarea
                className="doc-reason"
                placeholder="Describe your symptoms or reason..."
                value={reason}
                onChange={e => setReason(e.target.value)}
              />
              <button className="doc-confirm-btn" onClick={handleBook} disabled={booking}>
                {booking ? 'Booking...' : 'Confirm Appointment'}
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default Doctors;