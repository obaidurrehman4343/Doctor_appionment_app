import React from 'react';
import { FaCalendarCheck, FaUserMd, FaClock, FaShieldAlt } from 'react-icons/fa';
import styles from '../assets/styles/Home.module.css';

const features = [
  {
    icon: <FaCalendarCheck />,
    title: 'Easy Booking',
    desc: 'Schedule appointments online in seconds.'
  },
  {
    icon: <FaUserMd />,
    title: 'Expert Doctors',
    desc: 'Choose from a wide network of verified specialists.'
  },
  {
    icon: <FaClock />,
    title: '24/7 Availability',
    desc: 'Book anytime, anywhere – even on weekends.'
  },
  {
    icon: <FaShieldAlt />,
    title: 'Secure & Private',
    desc: 'Your data is protected with industry-standard security.'
  }
];

const Features = () => {
  return (
    <section className={styles.features}>
      <h2>Why Choose Us?</h2>
      <div className={styles.featuresGrid}>
        {features.map((item, idx) => (
          <div key={idx} className={styles.featureCard}>
            <div className={styles.featureIcon}>{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;