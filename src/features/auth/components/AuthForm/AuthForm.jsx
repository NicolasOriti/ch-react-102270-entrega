import { useForm } from '../../../../shared/hooks/useForm';
import Card from '../../../../shared/components/Card/Card';

import './AuthForm.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 6;

const validateCredentials = ({ email, password }) => {
  const errors = {};

  if (!email.trim()) errors.email = 'El email es obligatorio';
  else if (!EMAIL_REGEX.test(email)) errors.email = 'Ingresá un email válido';

  if (!password) errors.password = 'La contraseña es obligatoria';
  else if (password.length < MIN_PASSWORD_LENGTH)
    errors.password = `Mínimo ${MIN_PASSWORD_LENGTH} caracteres`;

  return errors;
};

const AuthForm = ({ title, submitLabel, submittingLabel, onSubmit, footer }) => {
  const {
    values,
    isSubmitting,
    submitError,
    handleOnChange,
    handleOnBlur,
    handleOnSubmit,
    getFieldError,
  } = useForm({ email: '', password: '' }, validateCredentials);

  return (
    <Card className='auth-form'>
      <form className='auth-form-form' onSubmit={handleOnSubmit(onSubmit)} noValidate>
        <h1 className='auth-form-title'>{title}</h1>

        <label className='auth-form-field'>
          <span>Email</span>
          <input
            type='email'
            name='email'
            value={values.email}
            onChange={handleOnChange}
            onBlur={handleOnBlur}
            aria-invalid={!!getFieldError('email')}
          />
          {getFieldError('email') && <p className='auth-form-error'>{getFieldError('email')}</p>}
        </label>

        <label className='auth-form-field'>
          <span>Contraseña</span>
          <input
            type='password'
            name='password'
            value={values.password}
            onChange={handleOnChange}
            onBlur={handleOnBlur}
            aria-invalid={!!getFieldError('password')}
          />
          {getFieldError('password') && (
            <p className='auth-form-error'>{getFieldError('password')}</p>
          )}
        </label>

        <button type='submit' className='auth-form-button' disabled={isSubmitting}>
          {isSubmitting ? submittingLabel : submitLabel}
        </button>

        {submitError && (
          <p className='auth-form-submit-error' role='alert'>
            {submitError}
          </p>
        )}

        {footer && <p className='auth-form-footer'>{footer}</p>}
      </form>
    </Card>
  );
};

export default AuthForm;
