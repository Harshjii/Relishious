import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatWeOffer from './components/WhatWeOffer';
import ProductGallery from './components/ProductGallery';
import InstagramFeed from './components/InstagramFeed';
import Testimonials from './components/Testimonials';
import CustomOrder from './components/CustomOrder';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-vanilla-50 to-blush-50">
      <Header />
      <Hero />
      <WhatWeOffer />
      <ProductGallery />
      <InstagramFeed />
      <Testimonials />
      <CustomOrder />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;