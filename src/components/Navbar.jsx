import React, { useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-container">
        
        <div className="nav-center">
          <span className="brand-text">Crown & Blade Co. 🌿</span>
        </div>

        <div className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        <div className={`nav-menu ${isMenuOpen ? 'open' : ''}`}>
          <a href="#home" className="btn btn-subtle nav-item" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#story" className="nav-link nav-item" onClick={() => setIsMenuOpen(false)}>Our Story</a>
          <a href="#menu" className="nav-link nav-item" onClick={() => setIsMenuOpen(false)}>Menu</a>
          <a href="#visit" className="nav-link nav-item" onClick={() => setIsMenuOpen(false)}>Visit</a>
          <a href="#book" className="btn btn-subtle nav-btn-book nav-item" onClick={() => setIsMenuOpen(false)}>
            <Calendar size={16} className="btn-icon" /> Book Your Chair
          </a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
