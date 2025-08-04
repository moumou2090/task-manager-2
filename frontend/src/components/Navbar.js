import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const token = localStorage.getItem('token');

  return (
    <nav className="navbar">
      <div className="navbar-logo">TaskManager</div>
      <ul className="navbar-links">
        <li><Link to="/">Accueil</Link></li>
        {token && <li><Link to="/tasks">Mes Tâches</Link></li>}
        {!token && <li><Link to="/login">Connexion</Link></li>}
        {!token && <li><Link to="/register">Inscription</Link></li>}
        {token && <li><button className="btn-logout" onClick={logout}>Déconnexion</button></li>}
      </ul>
    </nav>
  );
};

export default Navbar;
