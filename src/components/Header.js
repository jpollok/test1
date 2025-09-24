import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = ({ user, onLogout }) => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>Leave Management System</h1>
          </div>
          
          <nav className="nav">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Dashboard
            </Link>
            <Link 
              to="/apply" 
              className={`nav-link ${location.pathname === '/apply' ? 'active' : ''}`}
            >
              Apply Leave
            </Link>
            <Link 
              to="/leaves" 
              className={`nav-link ${location.pathname === '/leaves' ? 'active' : ''}`}
            >
              Leave History
            </Link>
          </nav>

          <div className="user-menu">
            <span className="user-name">Welcome, {user.name}</span>
            <button className="btn btn-secondary" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
