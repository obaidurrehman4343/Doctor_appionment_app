import React from 'react';
import { FaSearch, FaCalendarPlus, FaCheckCircle } from 'react-icons/fa';
import styles from '../assets/styles/Home.module.css';

const steps = [
  {
    icon: <FaSearch />,
    title: 'Find a Doctor',
    desc: 'Search by specialty, location, or availability.'
  },
  {
    icon: <FaCalendarPlus />,
    title: 'Book a Slot',
    desc: 'Choose a convenient time and confirm instantly.'
  },
  {
    icon: <FaCheckCircle />,
    title: 'Get Treated',
    desc: 'Visit the doctor and receive the care you need.'
  }
];

const HowItWorks = () => {
  return (
    <section className={styles.howItWorks}>
      <h2>How It Works</h2>
      <div className={styles.stepsContainer}>
        {steps.map((step, idx) => (
          <div key={idx} className={styles.step}>
            <div className={styles.stepIcon}>{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;