import React from 'react';

const PropertyDetails = ({ property, onClose }) => {
  if (!property) return null;

  return (
    <div className="property-details-overlay">
      <div className="property-details-modal">
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>
        
        <div className="property-details-content">
          <div className="property-details-header">
            <div className="property-main-image">
              <img src={property.image} alt={property.name} />
              <div className="property-status">For Sale</div>
            </div>
            
            <div className="property-basic-info">
              <h1>{property.name}</h1>
              <p className="property-price">${property.price}</p>
              <p className="property-address">📍 {property.detail}</p>
              
              <div className="property-highlights">
                <div className="highlight">
                  <span className="highlight-number">3</span>
                  <span className="highlight-label">Bedrooms</span>
                </div>
                <div className="highlight">
                  <span className="highlight-number">2</span>
                  <span className="highlight-label">Bathrooms</span>
                </div>
                <div className="highlight">
                  <span className="highlight-number">2,400</span>
                  <span className="highlight-label">Sq Ft</span>
                </div>
                <div className="highlight">
                  <span className="highlight-number">2019</span>
                  <span className="highlight-label">Year Built</span>
                </div>
              </div>
            </div>
          </div>

          <div className="property-details-body">
            <div className="property-description">
              <h3>Property Description</h3>
              <p>
                This beautiful {property.name.toLowerCase()} offers modern living in a prime location. 
                With spacious rooms, contemporary finishes, and excellent amenities, this property 
                represents the perfect blend of comfort and style. The open-plan design creates a 
                seamless flow between living spaces, while large windows ensure abundant natural light 
                throughout the day.
              </p>
              
              <h4>Key Features:</h4>
              <ul className="features-list">
                <li>✅ Modern kitchen with premium appliances</li>
                <li>✅ Spacious master bedroom with walk-in closet</li>
                <li>✅ Private balcony with stunning views</li>
                <li>✅ In-unit washer and dryer</li>
                <li>✅ Hardwood floors throughout</li>
                <li>✅ Central air conditioning and heating</li>
                <li>✅ Secure building with 24/7 concierge</li>
                <li>✅ Fitness center and rooftop terrace</li>
              </ul>
            </div>

            <div className="property-amenities">
              <h3>Building Amenities</h3>
              <div className="amenities-grid">
                <div className="amenity-item">
                  <span className="amenity-icon">🏊‍♂️</span>
                  <span>Swimming Pool</span>
                </div>
                <div className="amenity-item">
                  <span className="amenity-icon">🏋️‍♂️</span>
                  <span>Fitness Center</span>
                </div>
                <div className="amenity-item">
                  <span className="amenity-icon">🅿️</span>
                  <span>Parking Garage</span>
                </div>
                <div className="amenity-item">
                  <span className="amenity-icon">🌳</span>
                  <span>Garden/Courtyard</span>
                </div>
                <div className="amenity-item">
                  <span className="amenity-icon">🔒</span>
                  <span>Security System</span>
                </div>
                <div className="amenity-item">
                  <span className="amenity-icon">🎯</span>
                  <span>Recreation Room</span>
                </div>
              </div>
            </div>

            <div className="property-location">
              <h3>Location & Neighborhood</h3>
              <p>
                Located in one of the city's most desirable neighborhoods, this property offers 
                easy access to shopping, dining, and entertainment. Public transportation is 
                conveniently located nearby, making commuting effortless.
              </p>
              
              <div className="nearby-places">
                <div className="place-item">
                  <span>🏫 Schools within 0.5 miles</span>
                </div>
                <div className="place-item">
                  <span>🛒 Shopping centers within 1 mile</span>
                </div>
                <div className="place-item">
                  <span>🚇 Metro station 0.3 miles</span>
                </div>
                <div className="place-item">
                  <span>🏥 Hospital within 2 miles</span>
                </div>
              </div>
            </div>

            <div className="property-contact">
              <h3>Interested in this property?</h3>
              <div className="contact-buttons">
                <button className="contact-btn primary">
                  📞 Call Agent
                </button>
                <button className="contact-btn secondary">
                  📧 Send Message
                </button>
                <button className="contact-btn secondary">
                  📅 Schedule Tour
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
