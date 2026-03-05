import React, { useEffect, useState } from 'react';
import { patientAxios } from '../api';
import { useAuth } from './AuthContext';

const Profile = () => {
  const { patient, setPatient } = useAuth();
  const [form, setForm] = useState({ name:'', age:'', gender:'', phone:'' });
  const [pwForm, setPwForm] = useState({ old_password:'', new_password:'', confirm_password:'' });
  const [profileMsg, setProfileMsg] = useState({ type:'', text:'' });
  const [pwMsg, setPwMsg] = useState({ type:'', text:'' });
  const [saving, setSaving] = useState(false);
  const [changingPw, setChangingPw] = useState(false);
  const [tab, setTab] = useState('profile');

  useEffect(() => {
    patientAxios.get('/api/patient/profile/')
      .then(r => {
        setForm({
          name: r.data.name || '',
          age: r.data.age || '',
          gender: r.data.gender || '',
          phone: r.data.phone || '',
        });
        setPatient(r.data);
      })
      .catch(() => {});
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setProfileMsg({ type:'', text:'' });
    try {
      const r = await patientAxios.put('/api/patient/profile/', form);
      setPatient(r.data);
      localStorage.setItem('patientUser', JSON.stringify(r.data));
      // Re-populate form with saved values so it stays visible
      setForm({
        name: r.data.name || '',
        age: r.data.age || '',
        gender: r.data.gender || '',
        phone: r.data.phone || '',
      });
      setProfileMsg({ type:'success', text:'✓ Profile updated successfully!' });
      setTimeout(() => setProfileMsg({ type:'', text:'' }), 4000);
    } catch (err) {
      const d = err.response?.data;
      const msg = typeof d === 'object' ? Object.values(d).flat().join(', ') : 'Update failed.';
      setProfileMsg({ type:'error', text: msg });
    } finally {
      setSaving(false);
    }
  };

  const handlePwChange = async (e) => {
    e.preventDefault();
    if (pwForm.new_password !== pwForm.confirm_password) {
      setPwMsg({ type:'error', text:'New passwords do not match.' });
      return;
    }
    setChangingPw(true);
    setPwMsg({ type:'', text:'' });
    try {
      await patientAxios.post('/api/patient/change-password/', {
        old_password: pwForm.old_password,
        new_password: pwForm.new_password,
      });
      setPwMsg({ type:'success', text:'✓ Password changed successfully!' });
      setPwForm({ old_password:'', new_password:'', confirm_password:'' });
      setTimeout(() => setPwMsg({ type:'', text:'' }), 4000);
    } catch (err) {
      const d = err.response?.data;
      const msg = typeof d === 'object' ? Object.values(d).flat().join(', ') : 'Failed to change password.';
      setPwMsg({ type:'error', text: msg });
    } finally {
      setChangingPw(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        .prof-title { font-family:'Syne',sans-serif; font-size:24px; font-weight:700; color:#fff; margin-bottom:4px; }
        .prof-sub { color:#6b7280; font-size:14px; margin-bottom:28px; }
        .prof-tabs { display:flex; gap:4px; margin-bottom:28px; background:#0c1120; border-radius:12px; padding:4px; width:fit-content; border:1px solid rgba(99,179,237,0.08); }
        .prof-tab { padding:8px 20px; border-radius:9px; border:none; background:transparent; color:#6b7280; font-size:13px; font-weight:500; cursor:pointer; font-family:'DM Sans',sans-serif; transition:all 0.2s; }
        .prof-tab.active { background:rgba(79,195,247,0.12); color:#4fc3f7; }
        .prof-card { background:#0c1120; border:1px solid rgba(99,179,237,0.08); border-radius:16px; padding:28px; max-width:520px; }
        .prof-info-header { display:flex; align-items:center; gap:16px; margin-bottom:28px; padding-bottom:20px; border-bottom:1px solid rgba(99,179,237,0.08); }
        .prof-avatar { width:56px; height:56px; border-radius:50%; background:linear-gradient(135deg,rgba(79,195,247,0.3),rgba(79,195,247,0.05)); border:2px solid rgba(79,195,247,0.3); display:flex; align-items:center; justify-content:center; font-family:'Syne',sans-serif; font-size:22px; font-weight:700; color:#4fc3f7; flex-shrink:0; }
        .prof-info-name { font-family:'Syne',sans-serif; font-size:18px; font-weight:700; color:#fff; }
        .prof-info-meta { font-size:12px; color:#6b7280; margin-top:3px; }
        .prof-form-group { margin-bottom:18px; }
        .prof-label { font-size:11px; color:#9ca3af; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:6px; display:block; }
        .prof-input, .prof-select { width:100%; background:#141c30; border:1px solid rgba(99,179,237,0.1); border-radius:10px; padding:11px 14px; color:#e8eaf0; font-size:14px; font-family:'DM Sans',sans-serif; outline:none; transition:border-color 0.2s; }
        .prof-input:focus, .prof-select:focus { border-color:rgba(79,195,247,0.4); }
        .prof-select option { background:#141c30; }
        .prof-row { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
        .prof-save-btn { width:100%; padding:12px; background:#4fc3f7; border:none; border-radius:10px; color:#060912; font-family:'Syne',sans-serif; font-size:14px; font-weight:700; cursor:pointer; transition:opacity 0.2s; margin-top:4px; }
        .prof-save-btn:disabled { opacity:0.5; cursor:not-allowed; }
        .prof-save-btn:not(:disabled):hover { opacity:0.88; }
        .prof-msg { padding:12px 16px; border-radius:10px; font-size:13px; margin-bottom:18px; font-weight:500; animation:prof-fadein 0.3s ease; }
        @keyframes prof-fadein { from{opacity:0;transform:translateY(-4px)} to{opacity:1;transform:translateY(0)} }
        .prof-msg.success { background:rgba(52,211,153,0.1); color:#34d399; border:1px solid rgba(52,211,153,0.25); }
        .prof-msg.error { background:rgba(248,113,113,0.1); color:#f87171; border:1px solid rgba(248,113,113,0.25); }
        .prof-readonly { padding:10px 14px; background:rgba(255,255,255,0.02); border:1px solid rgba(99,179,237,0.06); border-radius:10px; color:#6b7280; font-size:14px; }
        @media(max-width:480px){ .prof-row{grid-template-columns:1fr} .prof-card{padding:20px 16px} }
      `}</style>

      <div className="prof-title">My Profile</div>
      <div className="prof-sub">Manage your personal information and account security.</div>

      <div className="prof-tabs">
        <button className={`prof-tab ${tab==='profile'?'active':''}`} onClick={()=>setTab('profile')}>Personal Info</button>
        <button className={`prof-tab ${tab==='password'?'active':''}`} onClick={()=>setTab('password')}>Change Password</button>
      </div>

      {tab === 'profile' && (
        <div className="prof-card">
          <div className="prof-info-header">
            <div className="prof-avatar">{(form.name||patient?.name||'P')[0].toUpperCase()}</div>
            <div>
              <div className="prof-info-name">{form.name||patient?.name||'—'}</div>
              <div className="prof-info-meta">{patient?.username} · {patient?.email}</div>
            </div>
          </div>

          {/* Success/error message — appears above form, never replaces it */}
          {profileMsg.text && (
            <div className={`prof-msg ${profileMsg.type}`}>{profileMsg.text}</div>
          )}

          <form onSubmit={handleProfileSave}>
            <div className="prof-form-group">
              <label className="prof-label">Full Name</label>
              <input className="prof-input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
            </div>
            <div className="prof-row">
              <div className="prof-form-group">
                <label className="prof-label">Age</label>
                <input type="number" className="prof-input" value={form.age} onChange={e=>setForm({...form,age:e.target.value})} required />
              </div>
              <div className="prof-form-group">
                <label className="prof-label">Gender</label>
                <select className="prof-select" value={form.gender} onChange={e=>setForm({...form,gender:e.target.value})}>
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div className="prof-form-group">
              <label className="prof-label">Phone</label>
              <input className="prof-input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required />
            </div>
            <div className="prof-form-group">
              <label className="prof-label">Username (read-only)</label>
              <div className="prof-readonly">{patient?.username||'—'}</div>
            </div>
            <div className="prof-form-group">
              <label className="prof-label">Email (read-only)</label>
              <div className="prof-readonly">{patient?.email||'—'}</div>
            </div>
            <button type="submit" className="prof-save-btn" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      )}

      {tab === 'password' && (
        <div className="prof-card">
          {pwMsg.text && <div className={`prof-msg ${pwMsg.type}`}>{pwMsg.text}</div>}
          <form onSubmit={handlePwChange}>
            <div className="prof-form-group">
              <label className="prof-label">Current Password</label>
              <input type="password" className="prof-input" value={pwForm.old_password} onChange={e=>setPwForm({...pwForm,old_password:e.target.value})} required />
            </div>
            <div className="prof-form-group">
              <label className="prof-label">New Password</label>
              <input type="password" className="prof-input" value={pwForm.new_password} onChange={e=>setPwForm({...pwForm,new_password:e.target.value})} required />
            </div>
            <div className="prof-form-group">
              <label className="prof-label">Confirm New Password</label>
              <input type="password" className="prof-input" value={pwForm.confirm_password} onChange={e=>setPwForm({...pwForm,confirm_password:e.target.value})} required />
            </div>
            <button type="submit" className="prof-save-btn" disabled={changingPw}>
              {changingPw ? 'Changing...' : 'Change Password'}
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Profile;