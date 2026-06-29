import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const testimonialsData = [
  {
    id: 1,
    name: "James Sterling",
    role: "CEO, TechVentures",
    quote: "The attention to detail at Empire Owl is unmatched. It's not just a haircut; it's a recalibration of my entire week."
  },
  {
    id: 2,
    name: "Marcus Thorne",
    role: "Creative Director",
    quote: "A true masterclass in traditional grooming. The atmosphere, the precision, and the service are all unequivocally five-star."
  },
  {
    id: 3,
    name: "Julian Brooks",
    role: "Architect",
    quote: "Finding a barber who understands both classic style and modern trends is rare. Empire Owl delivers perfection every time."
  }
];

const Testimonials = () => {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="testimonials-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-tagline text-gold">Clientele</span>
          <h2 className="heading-secondary">Words from the Elite</h2>
        </div>
        
        <div className="testimonials-grid">
          {testimonialsData.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--accent-gold)" color="var(--accent-gold)" />
                ))}
              </div>
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              <div className="testimonial-author">
                <span className="author-name">{testimonial.name}</span>
                <span className="author-role">{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
