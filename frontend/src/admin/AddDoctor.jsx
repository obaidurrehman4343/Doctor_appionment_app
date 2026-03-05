import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from '../assets/styles/Admin.module.css';

const AddDoctor = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    experience: '',
    fee: '',
    username: '',
    password: '',
    email: '',
    available_days: 'Mon,Tue,Wed,Thu,Fri',
    start_time: '09:00',
    end_time: '17:00',
    slot_duration: 30,
    has_lunch_break: true,
    lunch_start: '13:00',
    lunch_end: '14:00',
    profile_image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
    setLoading(true);
    setError('');

    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (formData[key] !== null && formData[key] !== undefined) {
        data.append(key, formData[key]);
      }
    });

    try {
      await axios.post('http://localhost:8000/api/admin/doctors/', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/admin/doctors');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add doctor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2>Add New Doctor</h2>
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
            <label>Username *</label>
            <input name="username" value={formData.username} onChange={handleChange} required />
          </div>
          <div className={styles.formGroup}>
            <label>Password *</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} required />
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
          <div className={styles.formGroup} style={{ justifyContent: 'center', alignItems: 'flex-start' }}>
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
              <img src={imagePreview} alt="Preview" style={{ maxWidth: '100%', maxHeight: '150px', marginTop: '0.5rem' }} />
            </div>
          )}
        </div>

        <button type="submit" disabled={loading} className={styles.submitBtn}>
          {loading ? 'Adding...' : 'Add Doctor'}
        </button>
      </form>
    </div>
  );
};

export default AddDoctor;