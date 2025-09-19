import React, { useState } from 'react';  
import { Link } from 'react-router-dom';
import { FaComments } from 'react-icons/fa';
import { FiChevronDown } from 'react-icons/fi';
import logo from '../../images/about02.png'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="main-header">
      <div className="container-fluid">
        <div className="row align-items-center">
          {/* Logo */}
          <div className="col-6 col-md-4 col-lg-2">
            <div className="logo-wrapper">
              <div className="logo-icon">
                <img src={logo} alt="" />
              </div>
              <span className="logo-text">TroCare</span>
            </div>
          </div>

          {/* Desktop Navigation - Only show on large screens */}
          <div className="col-lg-7 d-none d-lg-block">
            <nav className="main-nav">
              <ul className="nav-list">
                <li className="nav-item">
                  <Link to="/platform" className="nav-link">
                    Platform <FiChevronDown className="dropdown-icon" />
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/solutions" className="nav-link">
                    Solutions <FiChevronDown className="dropdown-icon" />
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/integration" className="nav-link">
                    Integration <FiChevronDown className="dropdown-icon" />
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/resources" className="nav-link">
                    Resources <FiChevronDown className="dropdown-icon" />
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/contact" className="nav-link">Contact us</Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Desktop Actions - Only show on large screens */}
          <div className="col-lg-3 d-none d-lg-block">
            <div className="header-actions">
              <Link to="/login" className="login-link">Login</Link>
              <button className="demo-btn">Book a demo</button>
            </div>
          </div>

          {/* Mobile/Tablet Menu Toggle - Show on mobile and tablet */}
          <div className="col-6 col-md-8 d-lg-none text-end">
            <button className="mobile-menu-toggle" onClick={toggleMenu}>
              <span className={`hamburger ${isMenuOpen ? 'open' : ''}`}>
                <span></span>
                <span></span>
                <span></span>
              </span>
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Menu */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <div className="mobile-nav">
            <Link to="/platform" className="mobile-nav-link" onClick={toggleMenu}>
              Platform
            </Link>
            <Link to="/solutions" className="mobile-nav-link" onClick={toggleMenu}>
              Solutions
            </Link>
            <Link to="/integration" className="mobile-nav-link" onClick={toggleMenu}>
              Integration
            </Link>
            <Link to="/resources" className="mobile-nav-link" onClick={toggleMenu}>
              Resources
            </Link>
            <Link to="/contact" className="mobile-nav-link" onClick={toggleMenu}>
              Contact us
            </Link>
            <div className="mobile-actions">
              <Link to="/login" className="mobile-login" onClick={toggleMenu}>
                Login
              </Link>
              <button className="mobile-demo-btn">Book a demo</button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
