import { Link } from 'react-router';

import { useAuth } from './../../hooks/useAuth';

import './UserMenu.css';

const UserMenu = () => {
  const { user, loading, logout } = useAuth();

  if (loading) return null;

  if (!user) {
    return (
      <Link to='/login' className='user-menu-login'>
        Ingresar
      </Link>
    );
  }

  return (
    <div className='user-menu'>
      <span className='user-menu-email' title={user.email}>
        {user.email}
      </span>
      <button type='button' className='user-menu-logout' onClick={logout}>
        Cerrar sesion
      </button>
    </div>
  );
};

export default UserMenu;
