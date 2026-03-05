import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const PatientRoute = ({ children }) => {
  const { patientToken, loading } = useAuth();
  if (loading) return <div style={{display:'flex',justifyContent:'center',alignItems:'center',height:'100vh',background:'#0a0f1e',color:'#fff'}}>Loading...</div>;
  return patientToken ? children : <Navigate to="/login" />;
};

export default PatientRoute;