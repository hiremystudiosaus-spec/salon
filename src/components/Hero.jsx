import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-card">
          <div className="hero-overlay"></div>
          
          <div className="hero-content animate-fade">
            <h1 className="hero-title">
              Royal hair, wise<br/>
              hands, homestyle<br/>
              care
            </h1>
            <p className="hero-subtitle">
              Crown & Blade Co. is a highly rated independent salon in Langford, BC,<br/>
              blending elevated cuts, lived-in color, extensions, brows, lashes, and<br/>
              micro tattoos with warm, one-on-one attention.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
