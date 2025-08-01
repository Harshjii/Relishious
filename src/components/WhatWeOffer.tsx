import React from 'react';
import { Cake, Gift, Heart, Palette, Shield } from 'lucide-react';

const WhatWeOffer = () => {
  const offerings = [
    {
      icon: Cake,
      title: 'Celebration Cakes',
      description: 'Custom birthday, anniversary, and special occasion cakes made to perfection',
      color: 'from-pink-400 to-pink-600'
    },
    {
      icon: Heart,
      title: 'Premium Desserts',
      description: 'Artisanal cupcakes, pastries, and sweet treats for every palate',
      color: 'from-purple-400 to-purple-600'
    },
    {
      icon: Gift,
      title: 'Bulk Gifting',
      description: 'Corporate orders and bulk desserts for events and celebrations',
      color: 'from-blue-400 to-blue-600'
    },
    {
      icon: Palette,
      title: 'Custom Designs',
      description: 'Bring your vision to life with our personalized cake design service',
      color: 'from-green-400 to-green-600'
    },
    {
      icon: Shield,
      title: 'Eggless Guarantee',
      description: '100% eggless recipes without compromising on taste and quality',
      color: 'from-gold-400 to-gold-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-vanilla-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal-800 mb-6">
            What We Offer
          </h2>
          <p className="text-lg text-charcoal-600 max-w-2xl mx-auto">
            Every creation is a masterpiece, crafted with premium ingredients and endless love
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offerings.map((item, index) => (
            <div
              key={index}
              className="group bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/50"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className="text-white" size={28} />
              </div>
              
              <h3 className="text-2xl font-serif font-bold text-charcoal-800 mb-4 group-hover:text-gold-600 transition-colors duration-300">
                {item.title}
              </h3>
              
              <p className="text-charcoal-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeOffer;