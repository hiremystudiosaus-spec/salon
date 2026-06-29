import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import './BentoGrid.css';

const BentoGrid = () => {
  return (
    <section className="bento-section">
      <div className="container">
        
        <div className="bento-header">
          <div className="bento-title-box">
            <span className="pill-tag">Inside the Chair</span>
            <h2 className="bento-title">Cuts, color and beauty details with a lived-in finish</h2>
          </div>
          <p className="bento-desc">
            A quick look at the textures, tones and cozy salon moments clients come back for.
          </p>
        </div>

        <div className="bento-grid">
          {/* Card 1: Before/After */}
          <div className="bento-card bento-large before-after-card">
            {/* For simulation, using a static image of hair split or just text overlay */}
            <div className="ba-image-placeholder"></div>
            <div className="ba-overlay-content">
              <span className="overlay-tag">Transformation Focused</span>
              <h3>Real color, cut & curl glow-ups</h3>
              <div className="overlay-pills">
                <span className="pill">Same-visit polish</span>
                <span className="pill">Blonding + style</span>
              </div>
            </div>
          </div>

          <div className="bento-right-col">
            {/* Card 2: Consultation */}
            <div className="bento-card bg-white consult-card">
              <div>
                <span className="pill-tag" style={{ background: '#f5ead5', color: '#8b5a45'}}>Free</span>
                <h3>Consultation-first color</h3>
                <p>Complimentary consults for complex work, corrections and extensions.</p>
              </div>
              <button className="btn-circle"><ArrowRight size={20}/></button>
            </div>

            {/* Card 3: Texture */}
            <div className="bento-card bg-beige texture-card">
              <div className="avatar-group">
                <div className="avatar a1"></div>
                <div className="avatar a2"></div>
                <div className="avatar a3"></div>
              </div>
              <div className="texture-text">
                <h3>Tailored to your texture</h3>
                <p>Layered cuts, curls, density-aware color and extensions.</p>
              </div>
            </div>
          </div>

          {/* Card 4: Testimonials */}
          <div className="bento-card bg-beige review-card">
            <div className="review-stars-header">
              <div className="stars">
                {[1,2,3,4,5].map(i => <Star key={i} fill="#8b5a45" color="#8b5a45" size={24} />)}
              </div>
              <div className="rating-num">4.9 <span className="rating-text">community rating</span></div>
            </div>
            <div className="review-box">
              <p className="review-quote">"Kristy was fast and precise with my blonde transition. The salon felt warm, local and welcoming."</p>
              <div className="review-author">
                <div className="author-img"></div>
                <div>
                  <h4>Maya R.</h4>
                  <span>Balayage client</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
