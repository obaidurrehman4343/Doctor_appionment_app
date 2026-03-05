import React, { useEffect, useState } from 'react';
import { patientAxios } from '../api';

const statusColor = { Pending:'#f59e0b', Approved:'#4fc3f7', Completed:'#34d399', Cancelled:'#f87171' };
const statusBg = { Pending:'rgba(245,158,11,0.1)', Approved:'rgba(79,195,247,0.1)', Completed:'rgba(52,211,153,0.1)', Cancelled:'rgba(248,113,113,0.1)' };

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [cancelling, setCancelling] = useState(null);
  const [msg, setMsg] = useState({ id: null, type: '', text: '' });

  useEffect(() => {
    patientAxios.get('/api/patient/appointments/list/')
      .then(r => setAppointments(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return;
    setCancelling(id);
    try {
      await patientAxios.post(`/api/patient/appointments/${id}/cancel/`);
      setAppointments(prev =>
        prev.map(a => a.id === id ? { ...a, status: 'Cancelled' } : a)
      );
      setMsg({ id, type: 'success', text: 'Appointment cancelled.' });
    } catch (err) {
      setMsg({ id, type: 'error', text: err.response?.data?.error || 'Cannot cancel.' });
    } finally {
      setCancelling(null);
    }
  };

  const filters = ['All', 'Pending', 'Approved', 'Completed', 'Cancelled'];
  const displayed = filter === 'All' ? appointments : appointments.filter(a => a.status === filter);
  const today = new Date().toISOString().split('T')[0];

  return (
    <>
      <style>{`
        .apt-title { font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 700; color: #fff; margin-bottom: 4px; }
        .apt-sub { color: #6b7280; font-size: 14px; margin-bottom: 24px; }

        .apt-filters { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px; }
        .apt-filter-btn {
          padding: 7px 16px;
          border-radius: 20px;
          border: 1px solid rgba(99,179,237,0.12);
          background: transparent;
          color: #6b7280;
          font-size: 13px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s;
        }
        .apt-filter-btn:hover { color: #d1d5db; border-color: rgba(99,179,237,0.25); }
        .apt-filter-btn.active {
          background: rgba(79,195,247,0.1);
          border-color: rgba(79,195,247,0.3);
          color: #4fc3f7;
        }

        .apt-card {
          background: #0c1120;
          border: 1px solid rgba(99,179,237,0.08);
          border-radius: 14px;
          padding: 20px 24px;
          margin-bottom: 12px;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 12px;
          transition: border-color 0.2s;
        }
        .apt-card:hover { border-color: rgba(79,195,247,0.15); }

        .apt-doc-name { font-family: 'Syne', sans-serif; font-size: 16px; font-weight: 700; color: #fff; }
        .apt-spec { font-size: 12px; color: #6b7280; margin-top: 3px; }
        .apt-details { display: flex; gap: 20px; margin-top: 12px; flex-wrap: wrap; }
        .apt-detail { font-size: 13px; color: #9ca3af; }
        .apt-detail strong { color: #d1d5db; }

        .apt-reason {
          margin-top: 10px; font-size: 12px; color: #6b7280;
          background: rgba(255,255,255,0.02);
          border-left: 2px solid rgba(79,195,247,0.2);
          padding: 6px 10px;
          border-radius: 0 6px 6px 0;
        }

        .apt-right { display: flex; flex-direction: column; align-items: flex-end; gap: 10px; }
        .apt-status-badge {
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.5px;
          white-space: nowrap;
        }
        .apt-cancel-btn {
          padding: 7px 14px;
          background: rgba(239,68,68,0.08);
          border: 1px solid rgba(239,68,68,0.2);
          border-radius: 8px;
          color: #f87171;
          font-size: 12px;
          cursor: pointer;
          font-family: 'DM Sans', sans-serif;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .apt-cancel-btn:hover { background: rgba(239,68,68,0.15); }
        .apt-cancel-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        .apt-inline-msg { font-size: 12px; padding: 4px 8px; border-radius: 6px; }
        .apt-inline-msg.success { color: #34d399; background: rgba(52,211,153,0.08); }
        .apt-inline-msg.error { color: #f87171; background: rgba(248,113,113,0.08); }

        .apt-empty { text-align: center; padding: 48px; color: #4a5568; font-size: 14px; }
        .apt-count { font-size: 13px; color: #4a5568; margin-bottom: 16px; }
      `}</style>

      <div className="apt-title">My Appointments</div>
      <div className="apt-sub">Manage and track all your medical appointments.</div>

      <div className="apt-filters">
        {filters.map(f => (
          <button
            key={f}
            className={`apt-filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f}
            {f === 'All' ? ` (${appointments.length})` : ` (${appointments.filter(a => a.status === f).length})`}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="apt-empty">Loading appointments...</div>
      ) : displayed.length === 0 ? (
        <div className="apt-empty">No {filter !== 'All' ? filter.toLowerCase() : ''} appointments found.</div>
      ) : (
        <>
          <div className="apt-count">{displayed.length} appointment{displayed.length !== 1 ? 's' : ''}</div>
          {displayed.map(apt => {
            const canCancel = ['Pending','Approved'].includes(apt.status) && apt.appointment_date >= today;
            return (
              <div className="apt-card" key={apt.id}>
                <div>
                  <div className="apt-doc-name">Dr. {apt.doctor_name}</div>
                  <div className="apt-spec">{apt.doctor_specialization}</div>
                  <div className="apt-details">
                    <div className="apt-detail">📅 <strong>{apt.appointment_date}</strong></div>
                    <div className="apt-detail">🕐 <strong>{apt.appointment_time?.substring(0,5)}</strong></div>
                  </div>
                  {apt.reason && <div className="apt-reason">"{apt.reason}"</div>}
                  {msg.id === apt.id && (
                    <div className={`apt-inline-msg ${msg.type}`} style={{marginTop:'8px'}}>{msg.text}</div>
                  )}
                </div>
                <div className="apt-right">
                  <span className="apt-status-badge" style={{
                    color: statusColor[apt.status],
                    background: statusBg[apt.status],
                    border: `1px solid ${statusColor[apt.status]}30`
                  }}>{apt.status}</span>
                  {canCancel && (
                    <button
                      className="apt-cancel-btn"
                      onClick={() => handleCancel(apt.id)}
                      disabled={cancelling === apt.id}
                    >
                      {cancelling === apt.id ? 'Cancelling...' : 'Cancel'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </>
      )}
    </>
  );
};

export default Appointments;