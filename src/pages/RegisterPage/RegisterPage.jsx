import { Link, Navigate, useLocation } from 'react-router';

import { useAuth } from './../../features/auth/hooks/useAuth';
import AuthForm from './../../features/auth/components/AuthForm/AuthForm';
import Section from '../../shared/components/Section/Section';

const RegisterPage = () => {
  const { user, register } = useAuth();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname ?? '/';

  if (user) return <Navigate to={redirectTo} replace />;

  return (
    <Section>
      <AuthForm
        title='Crear cuenta'
        submitLabel='Registrarme'
        submittingLabel='Creando cuenta...'
        onSubmit={register}
        footer={
          <>
            ¿Ya tenes cuenta?{' '}
            <Link to='/login' state={location.state}>
              Inicia sesion
            </Link>
          </>
        }
      />
    </Section>
  );
};

export default RegisterPage;
