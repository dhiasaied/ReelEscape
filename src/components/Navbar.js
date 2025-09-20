import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ theme, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
  };

  const handleDisconnect = () => {
    // Add disconnect logic here
    console.log('User disconnected');
    setIsUserDropdownOpen(false);
  };

  const handleSettings = () => {
    // Add settings navigation logic here
    console.log('Navigate to settings');
    setIsUserDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isUserDropdownOpen && !event.target.closest('.user-dropdown-container')) {
        setIsUserDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isUserDropdownOpen]);

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark sticky-top amazing-navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      {/* Animated Background Elements */}
      <div className="navbar-bg-elements">
        <div className="navbar-shape shape-1"></div>
        <div className="navbar-shape shape-2"></div>
        <div className="navbar-shape shape-3"></div>
      </div>

      <div className="container">
        {/* Enhanced Brand Logo */}
        <Link to="/" className="navbar-brand amazing-brand">
          <div className="brand-icon-wrapper">
            <i className="bi bi-film brand-icon"></i>
            <div className="brand-glow"></div>
          </div>
          <span className="brand-text">ReelEscape</span>
          <div className="brand-underline"></div>
        </Link>

        {/* Enhanced Mobile Toggle */}
        <button 
          className={`navbar-toggler amazing-toggler ${isMobileMenuOpen ? 'active' : ''}`}
          type="button" 
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation"
        >
          <span className="toggler-line"></span>
          <span className="toggler-line"></span>
          <span className="toggler-line"></span>
        </button>

        <div className={`collapse navbar-collapse amazing-nav-collapse ${isMobileMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 amazing-nav-list">
            <li className="nav-item">
              <NavLink 
                end 
                to="/" 
                className="nav-link amazing-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="nav-text">Home</span>
                <div className="nav-indicator"></div>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/series" 
                className="nav-link amazing-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="nav-text">Series</span>
                <div className="nav-indicator"></div>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/films" 
                className="nav-link amazing-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="nav-text">Films</span>
                <div className="nav-indicator"></div>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/new-popular" 
                className="nav-link amazing-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="nav-text">New & Popular</span>
                <div className="nav-indicator"></div>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/my-list" 
                className="nav-link amazing-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="nav-text">My List</span>
                <div className="nav-indicator"></div>
              </NavLink>
            </li>
          </ul>

          {/* Enhanced Action Buttons */}
          <div className="ms-3 d-flex align-items-center amazing-nav-actions">
            <Link
              to="/gifts"
              className="btn amazing-action-btn gifts-btn"
              aria-label="Gifts"
              title="Gifts"
            >
              <i className="bi bi-gift"></i>
              <div className="btn-ripple"></div>
            </Link>
            
            <Link
              to="/notifications"
              className="btn amazing-action-btn notifications-btn position-relative"
              aria-label="Notifications"
              title="Notifications"
            >
              <i className="bi bi-bell"></i>
              <div className="notification-dot"></div>
              <div className="btn-ripple"></div>
            </Link>
            
            <button
              type="button"
              className="btn amazing-action-btn theme-btn"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <i className={`bi ${theme === 'dark' ? 'bi-moon-stars-fill' : 'bi-sun-fill'}`}></i>
              <span className="ms-2 d-none d-sm-inline">{theme === 'dark' ? 'Dark' : 'Light'}</span>
              <div className="btn-ripple"></div>
            </button>

            {/* User Profile Dropdown */}
            <div className="user-dropdown-container position-relative">
              <button
                type="button"
                className="btn amazing-user-btn"
                onClick={toggleUserDropdown}
                aria-label="User menu"
                title="User menu"
              >
                <div className="user-avatar">
                  <img 
                    src="https://avatars.githubusercontent.com/u/96437437?v=4" 
                    alt="User Avatar" 
                    className="user-avatar-img"
                  />
                  <div className="user-status-indicator"></div>
                </div>
                <div className="btn-ripple"></div>
              </button>

              {/* Dropdown Menu */}
              <div className={`user-dropdown-menu ${isUserDropdownOpen ? 'show' : ''}`}>
                <div className="dropdown-header">
                  <div className="user-info">
                    <img 
                      src="https://avatars.githubusercontent.com/u/96437437?v=4" 
                      alt="User Avatar" 
                      className="dropdown-avatar"
                    />
                    <div className="user-details">
                      <div className="user-name">John Doe</div>
                      <div className="user-email">john.doe@example.com</div>
                    </div>
                  </div>
                </div>
                
                <div className="dropdown-divider"></div>
                
                <div className="dropdown-items">
                  <button 
                    className="dropdown-item"
                    onClick={handleSettings}
                  >
                    <i className="bi bi-gear-fill me-2"></i>
                    <span>Settings</span>
                  </button>
                  
                  <button 
                    className="dropdown-item disconnect-item"
                    onClick={handleDisconnect}
                  >
                    <i className="bi bi-box-arrow-right me-2"></i>
                    <span>Disconnect</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}


