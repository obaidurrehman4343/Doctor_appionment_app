import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import styles from '../assets/styles/Admin.module.css';

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/admin/doctors/');
      setDoctors(response.data);
    } catch (error) {
      console.error('Failed to fetch doctors', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      try {
        await axios.delete(`http://localhost:8000/api/admin/doctors/${id}/`);
        setDoctors(doctors.filter(doc => doc.id !== id));
      } catch (error) {
        console.error('Delete failed', error);
      }
    }
  };

  if (loading) return <div className={styles.loading}>Loading doctors...</div>;

  return (
    <div className={styles.doctorListContainer}>
      <div className={styles.listHeader}>
        <h2 className={styles.pageTitle}></h2>
        <Link to="/admin/doctors/add" className={styles.addBtn}>
          + Add Doctor
        </Link>
      </div>

      {doctors.length === 0 ? (
        <p className={styles.noData}>No doctors found. Add one!</p>
      ) : (
        <div className={styles.doctorGrid}>
          {doctors.map((doc) => (
            <div key={doc.id} className={styles.doctorCard}>

              {/* Doctor Image */}
              <img
                src={doc.profile_image || 'https://via.placeholder.com/150?text=No+Image'}
                alt={doc.name}
                className={styles.doctorImage}
                onError={(e) => { e.target.src = 'https://via.placeholder.com/150?text=No+Image'; }}
              />

              {/* Doctor Details */}
              <div className={styles.cardDetails}>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Name:</span>
                  <span>{doc.name}</span>
                </div>

                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Specialization:</span>
                  <span>{doc.specialization}</span>
                </div>

                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Experience:</span>
                  <span>{doc.experience} years</span>
                </div>

                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Fee:</span>
                  <span>₹{doc.fee}</span>
                </div>

                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Available Days:</span>
                  <span>{doc.available_days}</span>
                </div>

                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Working Hours:</span>
                  <span>{doc.start_time} – {doc.end_time}</span>
                </div>

                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Slot Duration:</span>
                  <span>{doc.slot_duration} minutes</span>
                </div>

                {doc.has_lunch_break && (
                  <div className={styles.detailRow}>
                    <span className={styles.detailLabel}>Lunch Break:</span>
                    <span>{doc.lunch_start} – {doc.lunch_end}</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className={styles.cardActions}>
                <Link to={`/admin/doctors/edit/${doc.id}`} className={styles.editBtn}>
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(doc.id)}
                  className={styles.deleteBtn}
                >
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DoctorList;