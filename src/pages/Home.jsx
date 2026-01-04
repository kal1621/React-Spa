import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Home = () => {
  const { incrementVisits, visits, theme, toggleTheme } = useAppContext();

useEffect(() => {
  incrementVisits();
  
}, []); 

  return (
    <div className="page home">
      <h1>Welcome to React SPA</h1>
      <p>A modern Single Page Application with React Router</p>
      
      <div className="stats">
        <p>Total visits: <strong>{visits}</strong></p>
        <p>Current theme: <strong>{theme}</strong></p>
      </div>

      <div className="features">
        <h2>✨ Features</h2>
        <ul>
          <li>Client-side routing with React Router</li>
          <li>State management with Context API</li>
          <li>Theme switching (light/dark mode)</li>
          <li>Visit counter across pages</li>
          <li>No page reloads</li>
        </ul>
      </div>

      <div className="actions">
        <button onClick={toggleTheme} className="btn">
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
        <Link to="/contact" className="btn btn-secondary">
          Go to Contact
        </Link>
      </div>

      <div className="quick-links">
        <h3>Quick Navigation:</h3>
        <div className="links">
          <Link to="/about" className="link">About Us</Link>
          <Link to="/contact" className="link">Contact Page</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;