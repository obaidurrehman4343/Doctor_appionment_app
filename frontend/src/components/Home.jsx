import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Features from './Features';
import Doctors from './Doctors';
import HowItWorks from './HowItWorks';
import Testimonials from './Testimonials';
import Footer from './Footer';
import styles from '../assets/styles/Home.module.css';

const Home = () => {
  return (
    <div className={styles.home}>
      <Navbar />
      <Hero />
      <Features />
      <Doctors />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Home;