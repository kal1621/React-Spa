import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Navigation = () => {
  const location = useLocation();
  const { theme, toggleTheme, visits } = useAppContext();

  const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/about', label: 'About', icon: 'ℹ️' },
    { path: '/contact', label: 'Contact', icon: '📞' }
  ];

  return (
    <nav className={`navbar ${theme}`}>
      <div className="nav-brand">
        <Link to="/" className="logo">React SPA</Link>
      </div>
      
      <ul className="nav-list">
        {navItems.map(item => (
          <li key={item.path}>
            <Link 
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="nav-actions">
        <div className="visits-counter">
          <span>👁️ {visits}</span>
        </div>
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </nav>
  );
};

export default Navigation;