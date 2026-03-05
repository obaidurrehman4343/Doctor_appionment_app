import React from 'react';
import { FaQuoteRight } from 'react-icons/fa';
import styles from '../assets/styles/Home.module.css';

const testimonials = [
  {
    name: 'John Doe',
    text: 'Amazing service! I found a great cardiologist in minutes.',
    rating: 5
  },
  {
    name: 'Jane Smith',
    text: 'Very easy to use. The appointment was confirmed immediately.',
    rating: 5
  },
  {
    name: 'Robert Brown',
    text: 'The doctors are professional and the platform is secure.',
    rating: 4
  }
];

const Testimonials = () => {
  return (
    <section className={styles.testimonials}>
      <h2>What Our Patients Say</h2>
      <div className={styles.testimonialsGrid}>
        {testimonials.map((t, idx) => (
          <div key={idx} className={styles.testimonialCard}>
            <FaQuoteRight className={styles.quoteIcon} />
            <p>"{t.text}"</p>
            <h4>- {t.name}</h4>
            <div className={styles.rating}>{'★'.repeat(t.rating)}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;