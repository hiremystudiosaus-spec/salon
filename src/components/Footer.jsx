import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="visit" className="footer">
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-col">
            <h3 className="footer-brand">Crown & Blade Co. 🌿</h3>
            <p className="footer-address">
              123 Elite Avenue<br/>
              Langford, BC
            </p>
          </div>

          <div className="footer-col">
            <h4>Hours</h4>
            <ul className="footer-list">
              <li>Tue: 11am – 7pm</li>
              <li>Wed - Fri: 9am – 7pm</li>
              <li>Sat: 9am – 4pm</li>
              <li>Sun & Mon: Closed</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Menu</h4>
            <ul className="footer-list">
              <li><a href="#menu">Haircuts</a></li>
              <li><a href="#menu">Color & Blonding</a></li>
              <li><a href="#menu">Extensions</a></li>
              <li><a href="#menu">Brows & Lashes</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Connect</h4>
            <ul className="footer-list">
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Crown & Blade Co. All rights reserved.</p>
          <p>Designed by <a href="https://hiremystudios.com" target="_blank" rel="noopener noreferrer">hiremystudios</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
