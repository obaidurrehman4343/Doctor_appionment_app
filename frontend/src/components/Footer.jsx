import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import styles from '../assets/styles/Home.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerAbout}>
          <h3>MediCare+</h3>
          <p>Your trusted partner for hassle‑free doctor appointments.</p>
          <div className={styles.socialIcons}>
            <FaFacebook /><FaTwitter /><FaInstagram /><FaLinkedin />
          </div>
        </div>
        <div className={styles.footerLinks}>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/doctors">Doctors</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className={styles.footerContact}>
          <h4>Contact Us</h4>
          <p>📍 123 Health Street, Medical City</p>
          <p>📞 +1 234 567 890</p>
          <p>✉️ support@medicareplus.com</p>
        </div>
      </div>
      <div className={styles.copyright}>
        &copy; {new Date().getFullYear()} MediCare+. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;