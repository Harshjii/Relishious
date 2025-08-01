import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      rating: 5,
      text: 'Absolutely stunning cake for my daughter\'s birthday! The design was exactly what I envisioned and it tasted heavenly. Being eggless made it perfect for our family.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      occasion: 'Birthday Celebration'
    },
    {
      id: 2,
      name: 'Rahul & Meera',
      rating: 5,
      text: 'Our wedding cake was a masterpiece! The three-tier design was elegant and the taste was incredible. All our guests were asking about the bakery.',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150',
      occasion: 'Wedding Day'
    },
    {
      id: 3,
      name: 'Anjali Gupta',
      rating: 5,
      text: 'Perfect for my baby shower! The pink theme was adorable and the cake was so moist and delicious. Everyone loved it, and being eggless was a huge plus.',
      image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150',
      occasion: 'Baby Shower'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-vanilla-50 to-gold-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal-800 mb-6">
            Sweet Memories
          </h2>
          <p className="text-lg text-charcoal-600 max-w-2xl mx-auto">
            Hear from our happy customers about their special moments
          </p>
        </div>

        <div className="relative">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <img
                  src={testimonials[currentSlide].image}
                  alt={testimonials[currentSlide].name}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-gold-200 shadow-lg"
                />
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-4">
                  {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                    <Star key={i} className="text-gold-400 fill-current" size={20} />
                  ))}
                </div>
                
                <p className="text-lg md:text-xl text-charcoal-700 mb-6 leading-relaxed italic">
                  "{testimonials[currentSlide].text}"
                </p>
                
                <div>
                  <h4 className="text-xl font-serif font-bold text-charcoal-800 mb-1">
                    {testimonials[currentSlide].name}
                  </h4>
                  <p className="text-gold-600 font-medium">
                    {testimonials[currentSlide].occasion}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="text-charcoal-600" size={24} />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="text-charcoal-600" size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-gold-500 scale-125'
                    : 'bg-gold-200 hover:bg-gold-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;