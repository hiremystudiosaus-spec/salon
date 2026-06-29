import React from 'react';
import './Services.css';

const servicesData = [
  {
    id: 1,
    title: "The Royal Haircut",
    price: "$65",
    description: "Includes wash, precision cut, hot towel finish, and premium styling product application."
  },
  {
    id: 2,
    title: "Traditional Hot Towel Shave",
    price: "$55",
    description: "Classic straight razor shave with essential oils, hot lather, and soothing aftershave balm."
  },
  {
    id: 3,
    title: "Beard Sculpting & Conditioning",
    price: "$45",
    description: "Expert shaping, line-up, and deep conditioning treatment to keep your beard pristine."
  },
  {
    id: 4,
    title: "The Empire Package",
    price: "$110",
    description: "The ultimate grooming experience combining The Royal Haircut and Traditional Hot Towel Shave."
  }
];

const Services = () => {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="services-header">
          <span className="section-tagline text-gold">Signature Experiences</span>
          <h2 className="heading-secondary">The Service Menu</h2>
        </div>
        
        <div className="services-grid">
          {servicesData.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-card-header">
                <h3 className="service-title">{service.title}</h3>
                <span className="service-price">{service.price}</span>
              </div>
              <p className="service-desc">{service.description}</p>
            </div>
          ))}
        </div>
        
        <div className="services-cta text-center" style={{ marginTop: '4rem', textAlign: 'center' }}>
          <a href="#book" className="btn btn-outline" style={{
            border: '1px solid var(--accent-gold)',
            color: 'var(--text-primary)',
            padding: '1rem 3rem'
          }}>View Full Menu</a>
        </div>
      </div>
    </section>
  );
};

export default Services;
