import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../assets/styles/Home.module.css';

// You can replace these image URLs with your own
const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 2,
    name: 'Dr. Michael Lee',
    specialty: 'Dermatologist',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
  },
  {
    id: 3,
    name: 'Dr. Emily Davis',
    specialty: 'Pediatrician',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80'
  }
];

const Doctors = () => {
  return (
    <section className={styles.doctors}>
      <h2>Meet Our Specialists</h2>
      <div className={styles.doctorsGrid}>
        {doctors.map(doc => (
          <div key={doc.id} className={styles.doctorCard}>
            <img src={doc.image} alt={doc.name} />
            <h3>{doc.name}</h3>
            <p>{doc.specialty}</p>
            <Link to={`/doctors/${doc.id}`} className={styles.btnProfile}>View Profile</Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Doctors;