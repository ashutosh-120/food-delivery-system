import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer border-top">
      <div className="container footer-content grid">
        <div className="footer-brand">
          <div className="logo flex items-center gap-2">
            <span className="logo-icon" style={{fontSize: '2rem'}}>🍔</span>
            <h3>Crave<span className="text-primary">Bite</span></h3>
          </div>
          <p className="footer-text">Delivering happiness to your doorstep, hot and fresh.</p>
        </div>
        <div className="footer-links">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Help</h4>
          <ul>
            <li><a href="#">Support</a></li>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 CraveBite. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
