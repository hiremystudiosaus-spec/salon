import React from 'react';
import './Gallery.css';

const images = [
  "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
];

const Gallery = () => {
  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <div className="gallery-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-tagline text-gold">The Vibe</span>
          <h2 className="heading-secondary">Inside the Empire</h2>
        </div>
        
        <div className="gallery-grid">
          {images.map((src, index) => (
            <div key={index} className={`gallery-item item-${index}`}>
              <div className="gallery-image-wrapper">
                <img src={src} alt={`Salon interior ${index + 1}`} className="gallery-image" />
                <div className="gallery-overlay">
                  <span className="zoom-icon">+</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
