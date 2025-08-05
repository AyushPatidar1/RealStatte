import React from 'react';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>
              Discover Your <span className="gradient-text">Dream Home</span> 
              <br />With Us
            </h1>
            <p>
              Find the perfect property that matches your lifestyle and budget. 
              We offer premium real estate services with personalized attention 
              to help you make the right investment.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <h3>9,000+</h3>
                <p>Premium Products</p>
              </div>
              <div className="stat">
                <h3>2,000+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="stat">
                <h3>28+</h3>
                <p>Award Winning</p>
              </div>
            </div>
            <div className="hero-buttons">
              <button className="cta-button primary">
                <span>🎥</span> View Properties
              </button>
              <button className="cta-button secondary">Get Started</button>
            </div>
          </div>
          <div className="hero-image">
            <img src="/hero-image.png" alt="Beautiful Real Estate" />
            <div className="floating-card">
              <div className="card-content">
                <img src="/r1.png" alt="Property" className="card-image" />
                <div className="card-info">
                  <h4>Premium Villa</h4>
                  <p>$47,043</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
