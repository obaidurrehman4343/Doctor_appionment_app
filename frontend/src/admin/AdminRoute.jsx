import { Navigate } from 'react-router-dom';
import { useAdminAuth } from './AdminAuthContext';

const AdminRoute = ({ children }) => {
  const { adminToken, loading } = useAdminAuth();
  if (loading) return <div>Loading...</div>;
  return adminToken ? children : <Navigate to="/admin/login" />;
};

export default AdminRoute;