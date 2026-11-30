import { Navigate, Outlet } from 'react-router';

import { getCurrentAdmin } from '../../services/authService';

const ProtectedRoute = () => {
  if (!getCurrentAdmin()) {
    return <Navigate to='/login' replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
