import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/logo2.png" alt="Elite Properties" />
              <h3>Elite Properties</h3>
            </div>
            <p>
              Our vision is to make all people the best place to live for them.
            </p>
          </div>
          
          <div className="footer-section">
            <h4>Information</h4>
            <ul>
              <li><a href="#home">145 New York, FL 5467, USA</a></li>
              <li><a href="#properties">Property</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#about">Product</a></li>
              <li><a href="#contact">About Us</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Property</h4>
            <ul>
              <li><a href="#">Learning Modules</a></li>
              <li><a href="#">Partnership</a></li>
              <li><a href="#">Watch Demo</a></li>
              <li><a href="#">Event</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Elite Properties. All rights reserved.</p>
          <div className="social-links">
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
