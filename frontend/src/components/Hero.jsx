import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../assets/styles/Home.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroOverlay}>
        <div className={styles.heroContent}>
          <h1>Your Health, Our Priority</h1>
          <p>Book appointments with top doctors instantly. No waiting, no hassle.</p>
          <div className={styles.heroButtons}>
            <Link to="/register" className={styles.btnPrimary}>Get Started</Link>
            <Link to="/doctors" className={styles.btnSecondary}>Find Doctors</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;