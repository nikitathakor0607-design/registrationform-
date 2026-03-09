import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/3449/3449692.png" 
            alt="Logo" 
            className="nav-logo" 
          />
          <span className="nav-title">AdmissionPortal</span>
        </div>
        <button className="theme-toggle-btn" onClick={toggleTheme}>
          {isDarkMode ? '🌙 Dark' : '☀️ Light'}
        </button>
      </div>
    </nav>
  );
};

// CRITICAL: This line solves the "module has no exports" error
export default Navbar;