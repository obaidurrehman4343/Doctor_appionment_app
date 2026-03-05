import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { patientAxios } from '../api';
import { useAuth } from './AuthContext';

const PatientOverview = () => {
  const { patient } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    patientAxios.get('/api/patient/appointments/list/')
      .then(r => setAppointments(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const pending = appointments.filter(a => a.status === 'Pending').length;
  const approved = appointments.filter(a => a.status === 'Approved').length;
  const completed = appointments.filter(a => a.status === 'Completed').length;
  const upcoming = appointments.filter(a =>
    ['Pending','Approved'].includes(a.status) &&
    new Date(a.appointment_date) >= new Date()
  ).slice(0, 3);

  const statusColor = { Pending:'#f59e0b', Approved:'#4fc3f7', Completed:'#34d399', Cancelled:'#f87171' };
  const statusBg = { Pending:'rgba(245,158,11,0.1)', Approved:'rgba(79,195,247,0.1)', Completed:'rgba(52,211,153,0.1)', Cancelled:'rgba(248,113,113,0.1)' };

  return (
    <>
      <style>{`
        .ov-hello {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 4px;
        }
        .ov-hello span { color: #4fc3f7; }
        .ov-sub { color: #6b7280; font-size: 14px; margin-bottom: 32px; }

        .ov-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 32px;
        }
        .ov-stat {
          background: #0c1120;
          border: 1px solid rgba(99,179,237,0.08);
          border-radius: 16px;
          padding: 24px;
          transition: border-color 0.2s;
        }
        .ov-stat:hover { border-color: rgba(79,195,247,0.2); }
        .ov-stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 36px;
          font-weight: 800;
          color: #fff;
        }
        .ov-stat-label { color: #6b7280; font-size: 13px; margin-top: 4px; }
        .ov-stat-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          display: inline-block;
          margin-right: 6px;
        }

        .ov-section-title {
          font-family: 'Syne', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #e8eaf0;
          margin-bottom: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .ov-section-title a {
          font-size: 12px;
          color: #4fc3f7;
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
          font-weight: 400;
        }

        .ov-apt-card {
          background: #0c1120;
          border: 1px solid rgba(99,179,237,0.08);
          border-radius: 12px;
          padding: 16px 20px;
          margin-bottom: 10px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: border-color 0.2s;
        }
        .ov-apt-card:hover { border-color: rgba(79,195,247,0.15); }
        .ov-apt-doc { font-weight: 600; font-size: 14px; color: #e8eaf0; }
        .ov-apt-spec { font-size: 12px; color: #6b7280; margin-top: 2px; }
        .ov-apt-date { font-size: 13px; color: #9ca3af; text-align: right; }
        .ov-apt-time { font-size: 12px; color: #6b7280; margin-top: 2px; }
        .ov-status-badge {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        .ov-empty {
          text-align: center;
          padding: 32px;
          color: #4a5568;
          font-size: 14px;
        }

        .ov-quick {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 32px;
        }
        .ov-quick-card {
          background: #0c1120;
          border: 1px solid rgba(99,179,237,0.08);
          border-radius: 14px;
          padding: 20px;
          text-decoration: none;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .ov-quick-card:hover { border-color: rgba(79,195,247,0.25); background: rgba(79,195,247,0.04); }
        .ov-quick-icon {
          width: 44px; height: 44px;
          border-radius: 12px;
          background: rgba(79,195,247,0.1);
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
        }
        .ov-quick-label { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 600; color: #e8eaf0; }
        .ov-quick-desc { font-size: 11px; color: #6b7280; margin-top: 2px; }

        @media (max-width: 600px) {
          .ov-stats { grid-template-columns: 1fr; }
          .ov-quick { grid-template-columns: 1fr; }
          .ov-hello { font-size: 22px; }
        }
      `}</style>

      <div className="ov-hello">Hello, <span>{patient?.name?.split(' ')[0] || 'there'}</span> 👋</div>
      <div className="ov-sub">Here's what's happening with your health today.</div>

      {/* Stats */}
      <div className="ov-stats">
        <div className="ov-stat">
          <div className="ov-stat-num">{loading ? '—' : pending}</div>
          <div className="ov-stat-label"><span className="ov-stat-dot" style={{background:'#f59e0b'}}/>Pending</div>
        </div>
        <div className="ov-stat">
          <div className="ov-stat-num">{loading ? '—' : approved}</div>
          <div className="ov-stat-label"><span className="ov-stat-dot" style={{background:'#4fc3f7'}}/>Approved</div>
        </div>
        <div className="ov-stat">
          <div className="ov-stat-num">{loading ? '—' : completed}</div>
          <div className="ov-stat-label"><span className="ov-stat-dot" style={{background:'#34d399'}}/>Completed</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="ov-section-title">Quick Actions</div>
      <div className="ov-quick">
        <Link to="/dashboard/doctors" className="ov-quick-card">
          <div className="ov-quick-icon">🔍</div>
          <div>
            <div className="ov-quick-label">Find a Doctor</div>
            <div className="ov-quick-desc">Browse by specialization</div>
          </div>
        </Link>
        <Link to="/dashboard/appointments" className="ov-quick-card">
          <div className="ov-quick-icon">📋</div>
          <div>
            <div className="ov-quick-label">My Appointments</div>
            <div className="ov-quick-desc">View & manage bookings</div>
          </div>
        </Link>
      </div>

      {/* Upcoming Appointments */}
      <div className="ov-section-title">
        Upcoming Appointments
        <Link to="/dashboard/appointments">View all →</Link>
      </div>

      {loading ? (
        <div className="ov-empty">Loading...</div>
      ) : upcoming.length === 0 ? (
        <div className="ov-empty">No upcoming appointments. <Link to="/dashboard/doctors" style={{color:'#4fc3f7'}}>Book one now</Link></div>
      ) : (
        upcoming.map(apt => (
          <div className="ov-apt-card" key={apt.id}>
            <div>
              <div className="ov-apt-doc">Dr. {apt.doctor_name}</div>
              <div className="ov-apt-spec">{apt.doctor_specialization}</div>
            </div>
            <div className="ov-apt-date">
              {apt.appointment_date}
              <div className="ov-apt-time">{apt.appointment_time?.substring(0,5)}</div>
            </div>
            <span className="ov-status-badge" style={{
              color: statusColor[apt.status],
              background: statusBg[apt.status],
              border: `1px solid ${statusColor[apt.status]}30`
            }}>{apt.status}</span>
          </div>
        ))
      )}
    </>
  );
};

export default PatientOverview;