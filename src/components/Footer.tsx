import React from 'react';
import { MapPin, Phone, Instagram, Clock, Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-charcoal-800 to-charcoal-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold">Relishious</h3>
                <p className="text-sm text-gold-300 -mt-1">Bakehouse</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Crafting premium eggless cakes and desserts for your special celebrations since day one.
            </p>
            <a
              href="https://instagram.com/relishious_"
              className="inline-flex items-center text-pink-400 hover:text-pink-300 transition-colors duration-300"
            >
              <Instagram className="mr-2" size={20} />
              @relishious_
            </a>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h4 className="text-xl font-serif font-bold mb-6">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <Phone className="text-gold-400 mr-3 mt-1" size={18} />
                <div>
                  <p className="font-medium">WhatsApp Orders</p>
                  <a
                    href="https://wa.me/8383028112"
                    className="text-gold-300 hover:text-gold-200 transition-colors duration-300"
                  >
                    8383028112
                  </a>
                </div>
              </div>
              <div className="flex items-start">
                <MapPin className="text-gold-400 mr-3 mt-1" size={18} />
                <div>
                  <p className="font-medium">Delivery Areas</p>
                  <p className="text-gray-300 text-sm">Pan India | Cloud Kitchen</p>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="text-gold-400 mr-3 mt-1" size={18} />
                <div>
                  <p className="font-medium">Order Hours</p>
                  <p className="text-gray-300 text-sm">9 AM - 9 PM Daily</p>
                </div>
              </div>
            </div>
          </div>

          {/* Policies */}
          <div className="lg:col-span-1">
            <h4 className="text-xl font-serif font-bold mb-6">Policies</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <Shield className="text-green-400 mr-3 mt-1" size={16} />
                <p className="text-sm text-gray-300">100% Eggless Guarantee</p>
              </div>
              <p className="text-sm text-gray-300">• Minimum 3 days advance booking</p>
              <p className="text-sm text-gray-300">• 50% advance payment required</p>
              <p className="text-sm text-gray-300">• Free delivery within 15km</p>
              <p className="text-sm text-gray-300">• Custom designs welcome</p>
              <p className="text-sm text-gray-300">• Fresh baked to order</p>
            </div>
          </div>

          {/* Quick Order */}
          <div className="lg:col-span-1">
            <h4 className="text-xl font-serif font-bold mb-6">Quick Order</h4>
            <p className="text-gray-300 text-sm mb-4">
              Ready to place an order? Connect with us on WhatsApp for instant assistance.
            </p>
            <a
              href="https://wa.me/8383028112"
              className="inline-flex items-center bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-full font-medium hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Relishious Bakehouse. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Made with ❤️ for sweet celebrations
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;