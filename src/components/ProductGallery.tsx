import React, { useState } from 'react';
import { Filter } from 'lucide-react';

const ProductGallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'birthday', name: 'Birthday' },
    { id: 'wedding', name: 'Wedding' },
    { id: 'baby-shower', name: 'Baby Shower' },
    { id: 'chocolate', name: 'Chocolate' },
    { id: 'fusion', name: 'Fusion' },
    { id: 'mini', name: 'Mini Treats' }
  ];

  const products = [
    {
      id: 1,
      name: 'Chocolate Truffle Cake',
      price: 'From ₹899',
      category: 'chocolate',
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      id: 2,
      name: 'Rainbow Birthday Cake',
      price: 'From ₹1299',
      category: 'birthday',
      image: 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      id: 3,
      name: 'Elegant Wedding Cake',
      price: 'From ₹2499',
      category: 'wedding',
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      id: 4,
      name: 'Pink Baby Shower Cake',
      price: 'From ₹1099',
      category: 'baby-shower',
      image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      id: 5,
      name: 'Fusion Mango Cake',
      price: 'From ₹799',
      category: 'fusion',
      image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      id: 6,
      name: 'Mini Cupcake Box',
      price: 'From ₹499',
      category: 'mini',
      image: 'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      id: 7,
      name: 'Red Velvet Delight',
      price: 'From ₹999',
      category: 'chocolate',
      image: 'https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      id: 8,
      name: 'Princess Birthday Cake',
      price: 'From ₹1599',
      category: 'birthday',
      image: 'https://images.pexels.com/photos/1386444/pexels-photo-1386444.jpeg?auto=compress&cs=tinysrgb&w=500'
    }
  ];

  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products.filter(product => product.category === activeFilter);

  return (
    <section id="products" className="py-20 bg-gradient-to-br from-blush-50 to-vanilla-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal-800 mb-6">
            Our Creations
          </h2>
          <p className="text-lg text-charcoal-600 max-w-2xl mx-auto">
            Every piece tells a story, every bite creates a memory
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg">
            <Filter className="text-charcoal-600 mr-2" size={20} />
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === category.id
                    ? 'bg-gold-500 text-white shadow-lg transform scale-105'
                    : 'text-charcoal-600 hover:bg-gold-100 hover:text-gold-700'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href="https://wa.me/8383028112"
                    className="bg-gold-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gold-600 transition-colors duration-300"
                  >
                    Order Now
                  </a>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-charcoal-800 mb-2 group-hover:text-gold-600 transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-gold-600 font-semibold text-lg">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGallery;