import React, { useState } from 'react';
import '../Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  return (
    <header className="header">
      <nav className="nav">
        <div className="logo" onClick={() => scrollToSection('home')}>
          Asnain Younas
        </div>
        
        <ul className={`nav-links ${isMenuOpen ? 'nav-active' : ''}`}>
          <li>
            <span className="nav-link" onClick={() => scrollToSection('home')}>
              Home
            </span>
          </li>
          <li>
            <span className="nav-link" onClick={() => scrollToSection('about')}>
              About
            </span>
          </li>
          <li>
            <span className="nav-link" onClick={() => scrollToSection('skills')}>
              Skills
            </span>
          </li>
          <li>
            <span className="nav-link" onClick={() => scrollToSection('projects')}>
              Projects
            </span>
          </li>
          <li>
            <span className="nav-link" onClick={() => scrollToSection('contact')}>
              Contact
            </span>
          </li>
        </ul>

        <div className="burger" onClick={toggleMenu}>
          <div className="line1"></div>
          <div className="line2"></div>
          <div className="line3"></div>
        </div>
      </nav>
    </header>
  );
}

export default Header;