import { Link, Navigate, useLocation } from 'react-router';

import { useAuth } from './../../features/auth/hooks/useAuth';
import AuthForm from './../../features/auth/components/AuthForm/AuthForm';
import Section from '../../shared/components/Section/Section';

const LoginPage = () => {
  const { user, login } = useAuth();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname ?? '/';

  if (user) return <Navigate to={redirectTo} replace />;

  return (
    <Section>
      <AuthForm
        title='Iniciar Sesion'
        submitLabel='Ingresar'
        submittingLabel='Ingresando...'
        onSubmit={login}
        footer={
          <>
            No tenes cuenta?{' '}
            <Link to='/register' state={location.state}>
              Registrate
            </Link>
          </>
        }
      />
    </Section>
  );
};

export default LoginPage;
