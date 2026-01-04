import React, { useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

const About = () => {
  const { incrementVisits, visits, theme, setUser, user } = useAppContext();

  useEffect(() => {
  incrementVisits();
}, [incrementVisits]);

  const handleUserChange = () => {
    setUser({
      name: 'John Doe',
      email: 'john@example.com',
      joinDate: new Date().toLocaleDateString()
    });
  };

  return (
    <div className="page about">
      <h1>About This SPA</h1>
      <p className="page-info">Page visits: {visits} | Theme: {theme}</p>

      <div className="content">
        <section className="card">
          <h2>Project Overview</h2>
          <p>
            This Single Page Application demonstrates modern React development 
            with React Router and Context API for state management.
          </p>
          <p>
            Built as an intermediate frontend task, it showcases:
          </p>
          <ul>
            <li>Client-side routing without page reloads</li>
            <li>Persistent state across navigation</li>
            <li>Responsive design</li>
            <li>Theme switching (light/dark mode)</li>
            <li>Visit tracking across all pages</li>
          </ul>
        </section>

        <section className="card">
          <h2>Technology Stack</h2>
          <div className="tech-stack">
            {[
              { name: 'React', desc: 'UI Library with Hooks' },
              { name: 'React Router', desc: 'Client-side routing' },
              { name: 'Context API', desc: 'State management' },
              { name: 'CSS3', desc: 'Modern styling' },
              { name: 'Vite/CRA', desc: 'Build tool' }
            ].map((tech, idx) => (
              <div key={idx} className="tech-item">
                <h3>{tech.name}</h3>
                <p>{tech.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <h2>State Demo</h2>
          <button onClick={handleUserChange} className="btn">
            {user ? 'Update User' : 'Set User'}
          </button>
          {user && (
            <div className="user-info">
              <h3>User Profile</h3>
              <p>Name: {user.name}</p>
              <p>Email: {user.email}</p>
              <p>Joined: {user.joinDate}</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default About;