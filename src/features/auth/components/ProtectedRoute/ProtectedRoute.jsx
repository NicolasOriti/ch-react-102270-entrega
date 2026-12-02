import { Navigate, Outlet, useLocation } from 'react-router';

import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p className='async-status'>Verificando Sesion...</p>;

  if (!user) {
    return <Navigate to='/login' replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
