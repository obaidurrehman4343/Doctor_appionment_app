import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import styles from '../assets/styles/Admin.module.css';

// Helper to convert "HH:MM:SS" to "HH:MM"
const formatTime = (timeStr) => {
  if (!timeStr) return '';
  return timeStr.substring(0, 5);
};

const EditDoctor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/api/admin/doctors/${id}/`);
        const doctor = response.data;
        setFormData({
          name: doctor.name || '',
          specialization: doctor.specialization || '',
          experience: doctor.experience || '',
          fee: doctor.fee || '',
          username: doctor.username_display || '',      // from read‑only field
          password: '',                                 // always empty initially
          email: doctor.email_display || '',
          available_days: doctor.available_days || 'Mon,Tue,Wed,Thu,Fri',
          start_time: formatTime(doctor.start_time) || '09:00',
          end_time: formatTime(doctor.end_time) || '17:00',
          slot_duration: doctor.slot_duration || 30,
          has_lunch_break: doctor.has_lunch_break !== undefined ? doctor.has_lunch_break : true,
          lunch_start: formatTime(doctor.lunch_start) || '13:00',
          lunch_end: formatTime(doctor.lunch_end) || '14:00',
          profile_image: null,
        });
        if (doctor.profile_image) {
          setImagePreview(doctor.profile_image);
        }
      } catch (err) {
        setError('Failed to load doctor');
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') {
      const file = files[0];
      setFormData(prev => ({ ...prev, profile_image: file }));
      setImagePreview(URL.createObjectURL(file));
    } else if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    // Basic validation
    if (!formData.username.trim()) {
      setError('Username cannot be empty');
      setSaving(false);
      return;
    }
    if (!formData.email.trim()) {
      setError('Email cannot be empty');
      setSaving(false);
      return;
    }

    // Prepare payload – delete empty password so it's not sent
    const payload = { ...formData };
    if (!payload.password) delete payload.password;

    try {
      await axios.put(`http://localhost:8000/api/admin/doctors/${id}/`, payload);
      navigate('/admin/doctors');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update doctor');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;
  if (!formData) return <div className={styles.noData}>Doctor not found</div>;

  return (
    <div className={styles.formContainer}>
      <h2>Edit Doctor</h2>
      {error && <p className={styles.error}>{error}</p>}
      <form onSubmit={handleSubmit} className={styles.form}>
        {/* Row 1: Name & Specialization */}
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Name *</label>
            <input name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className={styles.formGroup}>
            <label>Specialization *</label>
            <input name="specialization" value={formData.specialization} onChange={handleChange} required />
          </div>
        </div>

        {/* Row 2: Experience & Fee */}
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Experience (years) *</label>
            <input type="number" name="experience" value={formData.experience} onChange={handleChange} required />
          </div>
          <div className={styles.formGroup}>
            <label>Fee (₹) *</label>
            <input type="number" name="fee" value={formData.fee} onChange={handleChange} required />
          </div>
        </div>

        {/* Row 3: Username & Password */}
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Username</label>
            <input name="username" value={formData.username} onChange={handleChange} />
            <small>Leave unchanged to keep current</small>
          </div>
          <div className={styles.formGroup}>
            <label>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} />
            <small>Leave blank to keep current</small>
          </div>
        </div>

        {/* Row 4: Email & Available Days */}
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} />
          </div>
          <div className={styles.formGroup}>
            <label>Available Days</label>
            <input name="available_days" value={formData.available_days} onChange={handleChange} />
          </div>
        </div>

        {/* Row 5: Start & End Time */}
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Start Time</label>
            <input type="time" name="start_time" value={formData.start_time} onChange={handleChange} />
          </div>
          <div className={styles.formGroup}>
            <label>End Time</label>
            <input type="time" name="end_time" value={formData.end_time} onChange={handleChange} />
          </div>
        </div>

        {/* Row 6: Slot Duration & Lunch Break Checkbox */}
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label>Slot Duration (min)</label>
            <input type="number" name="slot_duration" value={formData.slot_duration} onChange={handleChange} />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                name="has_lunch_break"
                checked={formData.has_lunch_break}
                onChange={handleChange}
              />
              Has Lunch Break
            </label>
          </div>
        </div>

        {/* Conditional Lunch Break Times */}
        {formData.has_lunch_break && (
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Lunch Start</label>
              <input type="time" name="lunch_start" value={formData.lunch_start} onChange={handleChange} />
            </div>
            <div className={styles.formGroup}>
              <label>Lunch End</label>
              <input type="time" name="lunch_end" value={formData.lunch_end} onChange={handleChange} />
            </div>
          </div>
        )}

        {/* Image Upload & Preview */}
        <div className={styles.formGroup}>
          <label>Profile Image</label>
          <input type="file" name="profile_image" accept="image/*" onChange={handleChange} />
          {imagePreview && (
            <div className={styles.imagePreview}>
              <img src={imagePreview} alt="Preview" />
            </div>
          )}
        </div>

        <button type="submit" disabled={saving} className={styles.submitBtn}>
          {saving ? 'Saving...' : 'Update Doctor'}
        </button>
      </form>
    </div>
  );
};

export default EditDoctor;