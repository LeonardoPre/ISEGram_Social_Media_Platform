import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/AuthProvider';
import { jwtDecode } from 'jwt-decode';

const PrivateRoute = () => {
  const user = useAuth();
  //TODO verify token with backend
  const tokenValid = (token: string) => {
    try {
      const decoded = jwtDecode(token);
      if (!decoded) return false;
      if (!decoded.exp) return false;
      return decoded.exp > Date.now() / 1000;
    } catch (error) {
      return false;
    }
  };
  if (!tokenValid(user.token)) return <Navigate to="/login" />;
  return <Outlet />;
};

export default PrivateRoute;
