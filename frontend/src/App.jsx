// // // import React from 'react';
// // // import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// // // import { AuthProvider, useAuth } from './auth/AuthContext';
// // // import { AdminAuthProvider } from './admin/AdminAuthContext';

// // // // Public components
// // // import Home from './components/Home';
// // // import Login from './auth/Login';
// // // import Register from './auth/Register';

// // // // Patient protected components
// // // import PatientDashboard from './auth/PatientDashboard';
// // // // import DoctorList from './auth/DoctorList';
// // // // import MyAppointments from './auth/MyAppointments';
// // // // import Profile from './auth/Profile';

// // // // Admin components
// // // import AdminLogin from './admin/AdminLogin';
// // // import AdminDashboard from './admin/AdminDashboard';
// // // import AdminRoute from './admin/AdminRoute';
// // // import DoctorList from './admin/DoctorList';
// // // import AddDoctor from './admin/AddDoctor';
// // // import EditDoctor from './admin/EditDoctor';

// // // // Patient Protected Route wrapper
// // // const ProtectedRoute = ({ children }) => {
// // //   const { token, loading } = useAuth();
// // //   if (loading) return <div>Loading...</div>;
// // //   return token ? children : <Navigate to="/login" />;
// // // };

// // // function App() {
// // //   return (
// // //     <AuthProvider>
// // //       <AdminAuthProvider>
// // //         <BrowserRouter>
// // //           <Routes>
// // //             {/* Public routes */}
// // //             <Route path="/" element={<Home />} />
// // //             <Route path="/login" element={<Login />} />
// // //             <Route path="/register" element={<Register />} />

// // //             {/* Patient protected routes */}
// // //             <Route
// // //               path="/dashboard"
// // //               element={
// // //                 <ProtectedRoute>
// // //                   <PatientDashboard />
// // //                 </ProtectedRoute>
// // //               }
// // //             />
// // //             <Route
// // //               path="/doctors"
// // //               element={
// // //                 <ProtectedRoute>
// // //                   {/* <DoctorList /> */}
// // //                   <div>Doctor List Page (coming soon)</div>
// // //                 </ProtectedRoute>
// // //               }
// // //             />
// // //             <Route
// // //               path="/appointments"
// // //               element={
// // //                 <ProtectedRoute>
// // //                   {/* <MyAppointments /> */}
// // //                   <div>My Appointments Page (coming soon)</div>
// // //                 </ProtectedRoute>
// // //               }
// // //             />
// // //             <Route
// // //               path="/profile"
// // //               element={
// // //                 <ProtectedRoute>
// // //                   {/* <Profile /> */}
// // //                   <div>Profile Page (coming soon)</div>
// // //                 </ProtectedRoute>
// // //               }
// // //             />

// // //             {/* Admin routes */}
// // //             <Route path="/admin/login" element={<AdminLogin />} />
            
// // //             <Route
// // //               path="/admin"
// // //               element={
// // //                 <AdminRoute>
// // //                   <AdminDashboard />
// // //                 </AdminRoute>
// // //               }
// // //             >
// // //               {/* Nested admin routes */}
// // //               <Route path="/admin/login" element={<AdminLogin />} />
// // //               <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>}></Route>
// // //               <Route index element={<div>Welcome to Admin Dashboard</div>} />
// // //               <Route path="doctors" element={<DoctorList />} />
// // //               <Route path="doctors/add" element={<AddDoctor />} />
// // //               <Route path="doctors/edit/:id" element={<EditDoctor />} />
              
// // //               {/* Add more admin routes as needed */}
// // //             </Route>

// // //             {/* Catch-all – redirect to home */}
// // //             <Route path="*" element={<Navigate to="/" />} />
// // //           </Routes>
// // //         </BrowserRouter>
// // //       </AdminAuthProvider>
// // //     </AuthProvider>
// // //   );
// // // }

// // // export default App;
// // import React from 'react';
// // import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// // import { AuthProvider, useAuth } from './auth/AuthContext';
// // import { AdminAuthProvider } from './admin/AdminAuthContext';

// // // Public components
// // import Home from './components/Home';
// // import Login from './auth/Login';
// // import Register from './auth/Register';

// // // Patient protected components
// // import PatientDashboard from './auth/PatientDashboard';
// // // import DoctorList from './auth/DoctorList';
// // // import MyAppointments from './auth/MyAppointments';
// // // import Profile from './auth/Profile';

// // // Admin components
// // import AdminLogin from './admin/AdminLogin';
// // import AdminDashboard from './admin/AdminDashboard';
// // import AdminRoute from './admin/AdminRoute';
// // import DoctorList from './admin/DoctorList';
// // import AddDoctor from './admin/AddDoctor';
// // import EditDoctor from './admin/EditDoctor';

// // // Patient Protected Route wrapper
// // const ProtectedRoute = ({ children }) => {
// //   const { token, loading } = useAuth();
// //   if (loading) return <div>Loading...</div>;
// //   return token ? children : <Navigate to="/login" />;
// // };

// // function App() {
// //   return (
// //     <AuthProvider>
// //       <AdminAuthProvider>
// //         <BrowserRouter>
// //           <Routes>
// //             {/* Public routes */}
// //             <Route path="/" element={<Home />} />
// //             <Route path="/login" element={<Login />} />
// //             <Route path="/register" element={<Register />} />

// //             {/* Patient protected routes */}
// //             <Route
// //               path="/dashboard"
// //               element={
// //                 <ProtectedRoute>
// //                   <PatientDashboard />
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/doctors"
// //               element={
// //                 <ProtectedRoute>
// //                   {/* <DoctorList /> */}
// //                   <div>Doctor List Page (coming soon)</div>
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/appointments"
// //               element={
// //                 <ProtectedRoute>
// //                   {/* <MyAppointments /> */}
// //                   <div>My Appointments Page (coming soon)</div>
// //                 </ProtectedRoute>
// //               }
// //             />
// //             <Route
// //               path="/profile"
// //               element={
// //                 <ProtectedRoute>
// //                   {/* <Profile /> */}
// //                   <div>Profile Page (coming soon)</div>
// //                 </ProtectedRoute>
// //               }
// //             />

// //             {/* Admin routes */}
// //             <Route path="/admin/login" element={<AdminLogin />} />

// //             <Route
// //               path="/admin"
// //               element={
// //                 <AdminRoute>
// //                   <AdminDashboard />
// //                 </AdminRoute>
// //               }
// //             >
// //               {/* Nested admin routes */}
// //               <Route index element={<div>Welcome to Admin Dashboard</div>} />
// //               <Route path="doctors" element={<DoctorList />} />
// //               <Route path="doctors/add" element={<AddDoctor />} />
// //               <Route path="doctors/edit/:id" element={<EditDoctor />} />
// //               {/* Add more admin routes later */}
// //             </Route>

// //             {/* Catch-all – redirect to home */}
// //             <Route path="*" element={<Navigate to="/" />} />
// //           </Routes>
// //         </BrowserRouter>
// //       </AdminAuthProvider>
// //     </AuthProvider>
// //   );
// // }

// // export default App;
// import React from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './auth/AuthContext';
// import { AdminAuthProvider } from './admin/AdminAuthContext';

// // Public components
// import Home from './components/Home';
// import Login from './auth/Login';
// import Register from './auth/Register';

// // Patient protected components
// import DoctorList from './auth/DoctorList';            // new – list of doctors
// import DoctorDetail from './auth/DoctorDetail';       // new – doctor detail & booking
// import MyAppointments from './auth/MyAppointments';   // new – patient's appointments
// import PatientProfile from './auth/PatientProfile';   // new – profile management
// import ChangePassword from './auth/ChangePassword';   // new – change password

// // Admin components
// import AdminLogin from './admin/AdminLogin';
// import AdminDashboard from './admin/AdminDashboard';
// import AdminRoute from './admin/AdminRoute';
// import DoctorListAdmin from './admin/DoctorList';          // admin's doctor list
// import AddDoctor from './admin/AddDoctor';
// import EditDoctor from './admin/EditDoctor';

// // Patient Protected Route wrapper
// const ProtectedRoute = ({ children }) => {
//   const { token, loading } = useAuth();
//   if (loading) return <div>Loading...</div>;
//   return token ? children : <Navigate to="/login" />;
// };

// function App() {
//   return (
//     <AuthProvider>
//       <AdminAuthProvider>
//         <BrowserRouter>
//           <Routes>
//             {/* ---------- Public Routes ---------- */}
//             <Route path="/" element={<Home />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />

//             {/* ---------- Patient Protected Routes ---------- */}
//             <Route
//               path="/doctors"
//               element={
//                 <ProtectedRoute>
//                   <DoctorList />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/doctors/:id"
//               element={
//                 <ProtectedRoute>
//                   <DoctorDetail />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/appointments"
//               element={
//                 <ProtectedRoute>
//                   <MyAppointments />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/profile"
//               element={
//                 <ProtectedRoute>
//                   <PatientProfile />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/change-password"
//               element={
//                 <ProtectedRoute>
//                   <ChangePassword />
//                 </ProtectedRoute>
//               }
//             />
//             {/* Optional: a simple dashboard home */}
//             <Route
//               path="/dashboard"
//               element={
//                 <ProtectedRoute>
//                   <div>Welcome to Patient Dashboard (you can add a summary here)</div>
//                 </ProtectedRoute>
//               }
//             />

//             {/* ---------- Admin Routes ---------- */}
//             <Route path="/admin/login" element={<AdminLogin />} />
//             <Route
//               path="/admin"
//               element={
//                 <AdminRoute>
//                   <AdminDashboard />
//                 </AdminRoute>
//               }
//             >
//               <Route index element={<div>Welcome to Admin Dashboard</div>} />
//               <Route path="doctors" element={<DoctorListAdmin />} />
//               <Route path="doctors/add" element={<AddDoctor />} />
//               <Route path="doctors/edit/:id" element={<EditDoctor />} />
//               {/* Add more admin routes as needed */}
//             </Route>

//             {/* ---------- Catch-all ---------- */}
//             <Route path="*" element={<Navigate to="/" />} />
//           </Routes>
//         </BrowserRouter>
//       </AdminAuthProvider>
//     </AuthProvider>
//   );
// }

// export default App;
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Admin
import { AdminAuthProvider } from './admin/AdminAuthContext';
import AdminRoute from './admin/AdminRoute';
import AdminLogin from './admin/AdminLogin';
import AdminDashboard from './admin/AdminDashboard';
import DoctorList from './admin/DoctorList';
import AddDoctor from './admin/AddDoctor';
import EditDoctor from './admin/EditDoctor';

// Patient
import { AuthProvider } from './auth/AuthContext';
import PatientRoute from './auth/PatientRoute';
import Login from './auth/Login';
import Register from './auth/Register';
import PatientDashboard from './auth/PatientDashboard';
import PatientOverview from './auth/PatientOverview';
import Doctors from './auth/Doctors';
import Appointments from './auth/Appointments';
import Profile from './auth/Profile';

// Public pages
import Home from './components/Home';

const App = () => {
  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <AuthProvider>
          <Routes>
            {/* Public */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Patient Dashboard */}
            <Route path="/dashboard" element={
              <PatientRoute><PatientDashboard /></PatientRoute>
            }>
              <Route index element={<PatientOverview />} />
              <Route path="doctors" element={<Doctors />} />
              <Route path="appointments" element={<Appointments />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            {/* Admin */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={
              <AdminRoute><AdminDashboard /></AdminRoute>
            }>
              <Route index element={<DoctorList />} />
              <Route path="doctors" element={<DoctorList />} />
              <Route path="doctors/add" element={<AddDoctor />} />
              <Route path="doctors/edit/:id" element={<EditDoctor />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </AdminAuthProvider>
    </BrowserRouter>
  );
};

export default App;