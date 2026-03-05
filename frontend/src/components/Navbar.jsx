import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserMd } from 'react-icons/fa';
import { useAuth } from '../auth/AuthContext';
import styles from '../assets/styles/Home.module.css'; // adjust path if needed

const Navbar = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <Link to="/" className={styles.logo}>
          <FaUserMd className={styles.logoIcon} /> MediCare+
        </Link>
        <ul className={styles.navMenu}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/doctors">Doctors</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          {token ? (
            <>
              <li><Link to="/dashboard" className={styles.btnLogin}>Dashboard</Link></li>
              <li><button onClick={handleLogout} className={styles.btnSignup}>Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login" className={styles.btnLogin}>Login</Link></li>
              <li><Link to="/register" className={styles.btnSignup}>Sign Up</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;