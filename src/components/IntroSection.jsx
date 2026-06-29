import React from 'react';
import './IntroSection.css';

const IntroSection = () => {
  return (
    <section id="story" className="intro-section">
      <div className="container">
        <h2 className="intro-text">
          We fuse the lion's royal confidence with the owl's precision and wisdom 
          <span className="inline-img-wrapper">
            <img src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=100&q=80" alt="Lion" className="inline-img" />
          </span> 
          to create high-end color, cuts, brows, lashes, and beauty details inside a cozy 
          <span className="inline-img-wrapper">
            <img src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=100&q=80" alt="Salon Chair" className="inline-img" />
          </span> 
          homestyle salon.
        </h2>
      </div>
    </section>
  );
};

export default IntroSection;
