import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/AuthProvider';
import { OrbitProgress } from 'react-loading-indicators';
import styles from './PrivateRoute.module.css';

const PrivateRoute = () => {
  const { token } = useAuth();
  const [isTokenValid, setIsTokenValid] = useState<boolean | null>(null);
  // If there is no token, redirect to login
  if (!token) {
    console.log('No token found');
    //setIsTokenValid(false);
    return <Navigate to="/login" />;
  }

  //if token is set, verify it with auth service
  useEffect(() => {
    const verifyToken = async () => {
      try {
        const response = await fetch('http://172.17.0.2:5000/user/verify', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          setIsTokenValid(true);
        } else {
          setIsTokenValid(false);
        }
      } catch (error) {
        console.error('Error verifying token:', error);
        setIsTokenValid(false);
      }
    };

    verifyToken();
  }, [token]);

  if (isTokenValid === null) {
    //cool loading spinner
    return (
      <div className={styles.loaderContainer}>
        <OrbitProgress dense color="#7131cc" size="medium" text="" textColor="" />
      </div>
    );
  }

  if (!isTokenValid) {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
};

export default PrivateRoute;
