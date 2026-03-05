import React, { createContext, useState, useContext, useEffect } from 'react';
import { publicAxios, patientAxios } from '../api';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [patientToken, setPatientToken] = useState(localStorage.getItem('patientToken'));
  const [patient, setPatient] = useState(JSON.parse(localStorage.getItem('patientUser') || 'null'));
  const [loading, setLoading] = useState(true);

  useEffect(() => { setLoading(false); }, []);

  const login = async (username, password) => {
    try {
      const response = await publicAxios.post('/api/patient/login/', { username, password });
      const { access, refresh } = response.data;
      localStorage.setItem('patientToken', access);
      if (refresh) localStorage.setItem('patientRefresh', refresh);
      setPatientToken(access);
      // fetch profile after login
      try {
        const profileRes = await patientAxios.get('/api/patient/profile/');
        setPatient(profileRes.data);
        localStorage.setItem('patientUser', JSON.stringify(profileRes.data));
      } catch {}
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.non_field_errors?.[0] || 'Login failed',
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('patientToken');
    localStorage.removeItem('patientRefresh');
    localStorage.removeItem('patientUser');
    setPatientToken(null);
    setPatient(null);
  };

  return (
    <AuthContext.Provider value={{ patientToken, patient, setPatient, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};