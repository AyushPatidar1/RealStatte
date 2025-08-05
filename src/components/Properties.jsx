import React, { useState } from 'react';
import propertyData from '../utils/slider.json';
import PropertyDetails from './PropertyDetails';

const Properties = () => {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const handleViewDetails = (property) => {
    setSelectedProperty(property);
    setShowDetails(true);
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedProperty(null);
  };

  return (
    <section className="properties" id="properties">
      <div className="container">
        <div className="section-header">
          <h2>Best Choices</h2>
          <p>Popular Residences</p>
        </div>
        
        <div className="property-grid">
          {propertyData.slice(0, 6).map((property, index) => (
            <div key={index} className="property-card">
              <div className="property-image">
                <img src={property.image} alt={property.name} />
                <div className="property-badge">For Sale</div>
                <button className="favorite-btn">❤️</button>
              </div>
              <div className="property-info">
                <h3>{property.name}</h3>
                <p className="price">${property.price}</p>
                <p className="location">📍 {property.detail}</p>
                <div className="property-features">
                  <span>🛏️ 3 Beds</span>
                  <span>🚿 2 Baths</span>
                  <span>📐 2,400 sqft</span>
                </div>
                <button 
                  className="view-details-btn"
                  onClick={() => handleViewDetails(property)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="view-all">
          <button className="view-all-btn">View All Properties</button>
        </div>
      </div>

      {showDetails && (
        <PropertyDetails 
          property={selectedProperty} 
          onClose={handleCloseDetails}
        />
      )}
    </section>
  );
};

export default Properties;
