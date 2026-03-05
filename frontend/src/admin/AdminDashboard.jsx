// import React, { useEffect, useState } from 'react';
// import { Outlet, useNavigate } from 'react-router-dom';
// import { useAdminAuth } from './AdminAuthContext';
// import AdminSidebar from './AdminSidebar';
// import axios from 'axios';
// import styles from '../assets/styles/Admin.module.css';

// const AdminDashboard = () => {
//   const { adminLogout } = useAdminAuth();
//   const navigate = useNavigate();
//   const [stats, setStats] = useState({
//     doctors: 0,
//     patients: 0,
//     appointments: 0,
//   });

//   useEffect(() => {
//     // Fetch dashboard stats from API (you can create these endpoints)
//     const fetchStats = async () => {
//       try {
//         const [docRes, patRes, appRes] = await Promise.all([
//           axios.get('http://localhost:8000/api/admin/doctors/'),
//           axios.get('http://localhost:8000/api/admin/patients/'), // you'll need to create this
//           axios.get('http://localhost:8000/api/admin/appointments/'), // and this
//         ]);
//         setStats({
//           doctors: docRes.data.length,
//           patients: patRes.data.length,
//           appointments: appRes.data.length,
//         });
//       } catch (err) {
//         console.error('Failed to fetch stats', err);
//       }
//     };
//     fetchStats();
//   }, []);

//   const handleLogout = () => {
//     adminLogout();
//     navigate('/admin/login');
//   };

//   return (
//     <div className={styles.dashboardContainer}>
//       <AdminSidebar />
//       <div className={styles.mainContent}>
//         <div className={styles.header}>
//           <h1>Admin Dashboard</h1>
//           <button onClick={handleLogout} className={styles.logoutBtn}>Logout</button>
//         </div>
//         <div className={styles.statsGrid}>
//           <div className={styles.statCard}>
//             <h3>Total Doctors</h3>
//             <p>{stats.doctors}</p>
//           </div>
//           <div className={styles.statCard}>
//             <h3>Total Patients</h3>
//             <p>{stats.patients}</p>
//           </div>
//           <div className={styles.statCard}>
//             <h3>Total Appointments</h3>
//             <p>{stats.appointments}</p>
//           </div>
//         </div>
//         {/* Nested routes will render here */}
//         <Outlet />
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard; 
import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAdminAuth } from './AdminAuthContext';
import AdminSidebar from './AdminSidebar';
import styles from '../assets/styles/Admin.module.css';

const AdminDashboard = () => {
  const { adminLogout } = useAdminAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  return (
    <div className={styles.dashboardContainer}>
      <AdminSidebar />
      <div className={styles.mainContent}>
        {/* Nested routes (like doctors list, add, edit) will render here */}
        <Outlet />
      </div>
    </div>
  );
};

export default AdminDashboard;