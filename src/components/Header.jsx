import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = ({ isDark, toggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-content">
        
        <div className="header-brand">
          <a href="#" className="logo-name">Gautam Singh</a>
          <span className="logo-title">Senior Software Engineer</span>
        </div>
        
        <div className="header-right">
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#about">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          
          <div className="header-actions">
            <a href="https://linkedin.com/in/gautam-singh-03b043130" target="_blank" className="social-icon-link" rel="noreferrer" title="LinkedIn Profile">
              <i className="fab fa-linkedin"></i>
            </a>
            <button className="theme-toggle" onClick={toggleTheme} title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
              <i className={isDark ? 'fas fa-sun' : 'fas fa-moon'}></i>
            </button>
            <a href="/Gautam_Singh_Resume.pdf" target="_blank" className="btn btn-primary" rel="noreferrer"><i className="fas fa-download"></i> Resume</a>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;
