import React, { createContext, useState, useContext, useEffect } from 'react';
import { adminAxios } from '../api';

const AdminAuthContext = createContext();
export const useAdminAuth = () => useContext(AdminAuthContext);

export const AdminAuthProvider = ({ children }) => {
  const [adminToken, setAdminToken] = useState(localStorage.getItem('adminToken'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  const adminLogin = async (username, password) => {
    try {
      // Use adminAxios but login doesn't need a token — interceptor handles null token fine
      const response = await adminAxios.post('/api/admin/login/', { username, password });
      const { access, refresh } = response.data;
      localStorage.setItem('adminToken', access);
      if (refresh) localStorage.setItem('adminRefresh', refresh);
      setAdminToken(access);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.non_field_errors?.[0] || 'Login failed',
      };
    }
  };

  const adminLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminRefresh');
    setAdminToken(null);
  };

  return (
    <AdminAuthContext.Provider value={{ adminToken, adminLogin, adminLogout, loading }}>
      {children}
    </AdminAuthContext.Provider>
  );
};