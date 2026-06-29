import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import './FAQ.css';

const faqData = [
  {
    id: 1,
    question: "Do I need a consultation before booking?",
    answer: "We recommend a consultation for any major color corrections, extensions, or drastic style changes to ensure we book enough time and align on your vision."
  },
  {
    id: 2,
    question: "How much will my color service cost?",
    answer: "Color services vary based on hair length, density, and the complexity of the desired result. Please see our pricing menu for starting rates, or book a free consultation for an exact quote."
  },
  {
    id: 3,
    question: "Can you work with curly or layered hair?",
    answer: "Absolutely. Our stylists are highly trained in texture-aware cutting and can perfectly tailor layers and shapes to suit your natural curl pattern."
  },
  {
    id: 4,
    question: "What extension methods do you offer?",
    answer: "We specialize in tape-in, sewn-in, and microbead extensions. We partner with premium brands to ensure a seamless, lived-in blend."
  },
  {
    id: 5,
    question: "What are your weekly hours?",
    answer: "We are open Tuesday 11–7, Wednesday to Friday 9–7, and Saturday 9–4. We are closed on Sundays and Mondays."
  }
];

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="faq-section">
      <div className="container">
        <h2 className="faq-title text-center">Frequently asked questions</h2>
        
        <div className="faq-container">
          {faqData.map(item => (
            <div 
              key={item.id} 
              className={`faq-card ${openId === item.id ? 'open' : ''}`}
              onClick={() => toggle(item.id)}
            >
              <div className="faq-header">
                <h3>{item.question}</h3>
                <button className="faq-toggle-btn">
                  {openId === item.id ? <Minus size={18} /> : <Plus size={18} />}
                </button>
              </div>
              <div className="faq-content">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
