import React, { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import { ROUTES } from './routeConfig';

const ProtectedRoute = ({ children }) => {
  const currentUser = useAuthStore((state) => state.currentUser);
  const checkSession = useAuthStore((state) => state.checkSession);
  const location = useLocation();

  useEffect(() => {
    checkSession();
  }, [checkSession, location.pathname]);

  if (!currentUser) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
