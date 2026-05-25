import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiMoon, FiSun, FiUser } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import Button from './Button';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { darkMode, toggleDarkMode } = useTheme();
  const location = useLocation();
  const isAuthenticated = localStorage.getItem('user');

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  const navLinks = isAuthenticated ? [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/doctors', label: 'Doctors' },
    { to: '/patients', label: 'Patients' },
    { to: '/pest-detection', label: 'Pest Detection' },
    { to: '/reports', label: 'Reports' }
  ] : [
    { to: '/', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/doctors', label: 'Doctors' },
    { to: '/patients', label: 'Patients' },
    { to: '/pest-detection', label: 'Pest Detection' },
    { to: '/reports', label: 'Reports' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar__container">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">💨</span>
          Smart Inhaler
        </Link>

        {/* Desktop Navigation */}
        <div className="navbar__desktop">
          <div className="navbar__links">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`navbar__link ${location.pathname === link.to ? 'navbar__link--active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="navbar__actions">
            <button
              className="navbar__theme-toggle"
              onClick={toggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <FiSun /> : <FiMoon />}
            </button>

            {isAuthenticated ? (
              <div className="navbar__user-menu">
                <button className="navbar__user-button">
                  <FiUser />
                </button>
                <div className="navbar__dropdown">
                  <Link to="/profile" className="navbar__dropdown-item">
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="navbar__dropdown-item navbar__dropdown-item--danger"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="navbar__auth-buttons">
                <Button variant="ghost" size="small" onClick={() => window.location.href = '/login'}>
                  Login
                </Button>
                <Button variant="primary" size="small" onClick={() => window.location.href = '/signup'}>
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="navbar__mobile-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`navbar__mobile ${isOpen ? 'navbar__mobile--open' : ''}`}>
        <div className="navbar__mobile-links">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`navbar__mobile-link ${location.pathname === link.to ? 'navbar__mobile-link--active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <div className="navbar__mobile-actions">
            <button
              className="navbar__theme-toggle navbar__theme-toggle--mobile"
              onClick={toggleDarkMode}
            >
              {darkMode ? <FiSun /> : <FiMoon />}
              {darkMode ? 'Light' : 'Dark'} Mode
            </button>

            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="navbar__mobile-link"
                  onClick={() => setIsOpen(false)}
                >
                  <FiUser /> Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="navbar__mobile-link navbar__mobile-link--danger"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="navbar__mobile-auth">
                <Button
                  variant="outline"
                  size="small"
                  onClick={() => {
                    setIsOpen(false);
                    window.location.href = '/login';
                  }}
                >
                  Login
                </Button>
                <Button
                  variant="primary"
                  size="small"
                  onClick={() => {
                    setIsOpen(false);
                    window.location.href = '/signup';
                  }}
                >
                  Sign Up
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
