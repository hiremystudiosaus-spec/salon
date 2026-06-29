import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IntroSection from './components/IntroSection';
import BentoGrid from './components/BentoGrid';
import PricingAccordion from './components/PricingAccordion';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <IntroSection />
        <BentoGrid />
        <PricingAccordion />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
