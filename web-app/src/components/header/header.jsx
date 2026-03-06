import React, { useState } from 'react';
import './header.css';
import logo from '../../assets/IMAGE.svg';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img src={logo} alt="Logo" className="logo-image" />
        </div>

        {}
        <div className={`burger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {}
        <nav className={`nav ${isOpen ? 'active' : ''}`}>
          <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#articles" onClick={() => setIsOpen(false)}>Articles</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
          
          {}
          <div className="mobile-only">
             <span className="cart">Cart (0)</span>
             <button className="btn-main">Get a free quote</button>
          </div>
        </nav>

        <div className="header-right desktop-only">
          <span className="cart">Cart (0)</span>
          <button className="btn-main">Get a free quote</button>
        </div>
      </div>
    </header>
  );
};

export default Header;