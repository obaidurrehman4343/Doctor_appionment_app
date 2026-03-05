import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FaHome, FaUserMd, FaUsers, FaCalendarAlt, FaSignOutAlt } from 'react-icons/fa';
import { useAdminAuth } from './AdminAuthContext';
import styles from '../assets/styles/Admin.module.css';

const AdminSidebar = () => {
  const { adminLogout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  return (
    <aside className={styles.sidebar}>
      <div>
        <h2>Admin Panel</h2>

        <ul>
          <li>
            <NavLink to="/admin" end>
              <FaHome /> Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to="/admin/doctors">
              <FaUserMd /> Doctors
            </NavLink>
          </li>

          <li>
            <NavLink to="/admin/patients">
              <FaUsers /> Patients
            </NavLink>
          </li>

          <li>
            <NavLink to="/admin/appointments">
              <FaCalendarAlt /> Appointments
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Footer Logout */}
      <div className={styles.sidebarFooter}>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;