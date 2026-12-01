import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export function RequireAuth() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    sessionStorage.setItem('toolshare:redirect', location.pathname);
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
