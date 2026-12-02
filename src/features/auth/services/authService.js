import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';

import { auth } from '../../../firebase/config';

const AUTH_ERROR_MESSAGES = {
  'auth/email-already-in-use': 'Ya existe una cuenta con ese email',
  'auth/invalid-email': 'El email no es válido',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
  'auth/invalid-credential': 'Email o contraseña incorrectos',
  'auth/too-many-requests': 'Demasiados intentos. Probá de nuevo en unos minutos',
  'auth/network-request-failed': 'Error de conexión. Revisá tu internet',
};

const toFriendlyError = (error) => {
  console.error(error);
  return new Error(AUTH_ERROR_MESSAGES[error.code] ?? 'Ocurrio un error. Intenta de nuevo');
};

const withFriendlyErrors =
  (fn) =>
  async (...args) => {
    try {
      return await fn(...args);
    } catch (error) {
      throw toFriendlyError(error);
    }
  };

export const registerUser = withFriendlyErrors(async ({ email, password }) => {
  const { user } = await createUserWithEmailAndPassword(auth, email.trim(), password);
  return user;
});

export const loginUser = withFriendlyErrors(async ({ email, password }) => {
  const { user } = await signInWithEmailAndPassword(auth, email.trim(), password);
  return user;
});

export const logoutUser = withFriendlyErrors(() => signOut(auth));

export const subscribeToAuthChanges = (callback) => onAuthStateChanged(auth, callback);
