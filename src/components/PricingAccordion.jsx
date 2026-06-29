import React, { useState } from 'react';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import './PricingAccordion.css';

const pricingData = [
  {
    id: 1,
    icon: '✂️',
    title: "Haircuts & styling",
    desc: "Kids, men's, and women's cuts with special praise from locals for layered shapes, curly styling, and fast, precise finishing.",
    linkText: "See haircut pricing",
    isOpen: true
  },
  {
    id: 2,
    icon: '$',
    title: "Color, blonding & balayage",
    desc: "Toners, root touch-ups, foils, solid color, lightening retouches, color corrections, balayage, and ombre.",
    linkText: "See color pricing",
    isOpen: false
  },
  {
    id: 3,
    icon: '☀️',
    title: "Extensions & specialty add-ons",
    desc: "Tape-in, sewn-in, and microbead extensions plus treatments, wash and style, tinsel, braids, and occasion up-dos.",
    linkText: "See extension pricing",
    isOpen: false
  },
  {
    id: 4,
    icon: '💧',
    title: "Brows, lashes & micro tattoos",
    desc: "Microblading, ombre brows, powder brows, lash sets, lash lift and tints, waxing, and custom micro tattoos.",
    linkText: "See beauty pricing",
    isOpen: false
  }
];

const PricingAccordion = () => {
  const [items, setItems] = useState(pricingData);

  const toggleItem = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, isOpen: !item.isOpen } : { ...item, isOpen: false }
    ));
  };

  return (
    <section id="menu" className="pricing-section">
      <div className="container">
        <div className="pricing-container">
          {items.map(item => (
            <div 
              key={item.id} 
              className={`pricing-card ${item.isOpen ? 'open' : ''}`}
              onClick={() => toggleItem(item.id)}
            >
              <div className="pricing-header">
                <div className="pricing-title-wrap">
                  <div className="pricing-icon">{item.icon}</div>
                  <h3 className="pricing-title">{item.title}</h3>
                </div>
                
                {!item.isOpen && (
                  <div className="pricing-desc-preview">
                    {item.desc}
                  </div>
                )}
                
                <button className="toggle-btn">
                  {item.isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </button>
              </div>

              <div className="pricing-content">
                <div className="content-inner">
                  <p>{item.desc}</p>
                  <a href="#" className="btn-pill-link">
                    <ArrowRight size={16} /> {item.linkText}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingAccordion;
