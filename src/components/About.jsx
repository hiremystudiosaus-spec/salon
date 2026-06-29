import React from 'react';
import { Scissors, ShieldCheck, Coffee } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Master Barber at work" 
            className="about-image"
          />
          <div className="about-image-border"></div>
        </div>
        
        <div className="about-content">
          <span className="section-tagline text-gold">Our Philosophy</span>
          <h2 className="heading-secondary about-title">Crafting Confidence<br/>Since Day One</h2>
          
          <div className="about-text">
            <p>
              At Empire Owl Salon, we believe that grooming is not just a routine, it is a ritual. 
              Our master barbers are dedicated to the art of precision, combining time-honored traditions 
              with modern techniques to deliver an unparalleled experience.
            </p>
            <p>
              From the moment you step into our sanctuary of dark woods and leather, you are treated to 
              luxury hospitality, meticulous attention to detail, and a cut that defines your signature style.
            </p>
          </div>
          
          <div className="about-features">
            <div className="feature">
              <Scissors className="feature-icon" />
              <span>Master Barbers</span>
            </div>
            <div className="feature">
              <ShieldCheck className="feature-icon" />
              <span>Premium Products</span>
            </div>
            <div className="feature">
              <Coffee className="feature-icon" />
              <span>Complimentary Drink</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
