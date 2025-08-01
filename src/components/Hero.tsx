import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Premium celebration cake"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Crafted for
            <span className="block text-gold-300">Celebration</span>
            <span className="block text-lg md:text-xl font-sans font-normal mt-4">
              Baked with Love
            </span>
          </h1>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-8 text-white/90">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm md:text-base">
              100% Eggless
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm md:text-base">
              Pre-order Only
            </span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm md:text-base">
              Customizable
            </span>
          </div>

          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Premium customizable celebration cakes and desserts, crafted with the finest ingredients for your special moments.
          </p>

          <a
            href="https://wa.me/8383028112"
            className="inline-flex items-center bg-gradient-to-r from-gold-500 to-gold-600 text-white px-8 py-4 rounded-full text-lg font-medium hover:from-gold-600 hover:to-gold-700 transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            Place Order on WhatsApp
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce bg-white/20 backdrop-blur-sm p-3 rounded-full">
            <ArrowDown className="text-white" size={24} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;