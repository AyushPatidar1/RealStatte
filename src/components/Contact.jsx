import React from 'react';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-content">
          <div className="contact-text">
            <h2>Get Started With Elite Properties</h2>
            <p>
              Subscribe and find super attractive price quotes from us.
              Find your residence soon!
            </p>
            <button className="contact-btn">Get Started</button>
          </div>
          <div className="contact-image">
            <img src="/contact.jpg" alt="Contact Us" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
