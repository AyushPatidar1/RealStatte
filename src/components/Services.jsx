import React from 'react';
import accordionData from '../utils/accordion';

const Services = () => {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-content">
          <div className="services-text">
            <h2>Our Value</h2>
            <p className="subtitle">Value We Give To You</p>
            <p className="description">
              We are always ready to help by providing the best services for you. 
              We believe a good place to live can make your life better.
            </p>
            
            <div className="accordion">
              {accordionData.map((item, index) => (
                <div key={index} className="accordion-item">
                  <div className="accordion-header">
                    <div className="icon">{item.icon}</div>
                    <h3>{item.heading}</h3>
                  </div>
                  <p className="accordion-detail">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="services-image">
            <img src="/value.png" alt="Our Services" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
