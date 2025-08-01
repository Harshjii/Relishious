import React, { useState } from 'react';
import { Upload, Calendar, User, MessageCircle, Cake } from 'lucide-react';

const CustomOrder = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    occasion: '',
    date: '',
    flavor: '',
    quantity: '',
    notes: ''
  });

  const occasions = [
    'Birthday',
    'Wedding',
    'Anniversary',
    'Baby Shower',
    'Graduation',
    'Corporate Event',
    'Other'
  ];

  const flavors = [
    'Chocolate Truffle',
    'Vanilla Bean',
    'Red Velvet',
    'Strawberry',
    'Mango',
    'Black Forest',
    'Butterscotch',
    'Custom Flavor'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi! I'd like to place a custom order:
    
Name: ${formData.name}
Phone: ${formData.phone}
Occasion: ${formData.occasion}
Date Needed: ${formData.date}
Flavor: ${formData.flavor}
Quantity: ${formData.quantity}
Special Notes: ${formData.notes}`;
    
    const whatsappUrl = `https://wa.me/8383028112?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="order" className="py-20 bg-gradient-to-br from-blush-50 to-vanilla-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal-800 mb-6">
            Custom Order
          </h2>
          <p className="text-lg text-charcoal-600 max-w-2xl mx-auto">
            Tell us about your dream cake and we'll bring it to life. All orders require advance booking.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center text-charcoal-700 font-medium mb-2">
                  <User className="mr-2 text-gold-500" size={20} />
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-white/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="flex items-center text-charcoal-700 font-medium mb-2">
                  <MessageCircle className="mr-2 text-gold-500" size={20} />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-white/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center text-charcoal-700 font-medium mb-2">
                  <Cake className="mr-2 text-gold-500" size={20} />
                  Occasion *
                </label>
                <select
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-white/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300"
                >
                  <option value="">Select occasion</option>
                  {occasions.map((occasion) => (
                    <option key={occasion} value={occasion}>
                      {occasion}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex items-center text-charcoal-700 font-medium mb-2">
                  <Calendar className="mr-2 text-gold-500" size={20} />
                  Date Needed *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  min={new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                  className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-white/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-charcoal-700 font-medium mb-2 block">
                  Flavor Preference *
                </label>
                <select
                  name="flavor"
                  value={formData.flavor}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-white/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300"
                >
                  <option value="">Select flavor</option>
                  {flavors.map((flavor) => (
                    <option key={flavor} value={flavor}>
                      {flavor}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-charcoal-700 font-medium mb-2 block">
                  Quantity/Size *
                </label>
                <input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-white/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300"
                  placeholder="e.g., 1 kg, 2 tier, 12 cupcakes"
                />
              </div>
            </div>

            <div>
              <label className="text-charcoal-700 font-medium mb-2 block">
                Special Requirements & Design Notes
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-white/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all duration-300 resize-none"
                placeholder="Describe your design preferences, color theme, any specific decorations, dietary restrictions, or special requests..."
              />
            </div>

            <div className="bg-gold-50 border border-gold-200 rounded-xl p-4">
              <div className="flex items-start">
                <Upload className="text-gold-600 mr-3 mt-1" size={20} />
                <div>
                  <h4 className="text-gold-800 font-medium mb-1">Upload Design Reference</h4>
                  <p className="text-gold-700 text-sm">
                    Have a specific design in mind? Send us images via WhatsApp after placing your order.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blush-50 border border-pink-200 rounded-xl p-4">
              <h4 className="text-pink-800 font-medium mb-2">Pre-order Policy</h4>
              <ul className="text-pink-700 text-sm space-y-1">
                <li>• Minimum 3 days advance booking required</li>
                <li>• 50% advance payment to confirm order</li>
                <li>• Free delivery within 15km radius</li>
                <li>• Custom designs may require additional time</li>
              </ul>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-gold-500 to-gold-600 text-white py-4 px-8 rounded-xl text-lg font-medium hover:from-gold-600 hover:to-gold-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Send Order via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CustomOrder;