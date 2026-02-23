// Navbar.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/dashboard">Land & Student Management</Link>
        </div>
        <div className="navbar-menu">
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/students" className="nav-link">Students</Link>
          <Link to="/students/add" className="nav-link">Add Student</Link>
          <Link to="/lands" className="nav-link">Lands</Link>
          <Link to="/lands/add" className="nav-link">Add Land</Link>
        </div>
        <div className="navbar-user">
          <span className="user-name">Welcome, {user?.username || 'User'}</span>
          <button onClick={handleLogout} className="btn btn-logout btn-small">Logout</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;