import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import NeuroNestLogo from '../assets/favicon.png'; 
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="nav-brand">
            <span className="logo-icon">N</span>
            <span className="logo-text">NeuroNest</span>
          </div>
          <button className="menu-toggle" onClick={handleMenuToggle}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/chat" className="nav-link" onClick={() => setIsMenuOpen(false)}>Chat</Link>
            <Link to="/dashboard" className="nav-link" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
            <Link to="/resources" className="nav-link" onClick={() => setIsMenuOpen(false)}>Resources</Link>
            <Link to="/analytics" className="nav-link" onClick={() => setIsMenuOpen(false)}>Analytics</Link>
          </div>
          <Link to="/emergency" className="emergency-btn">Emergency Help</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;