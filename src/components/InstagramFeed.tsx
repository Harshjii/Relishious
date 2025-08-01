import React from 'react';
import { Instagram, ExternalLink } from 'lucide-react';

const InstagramFeed = () => {
  const instagramPosts = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Beautiful baby shower cake 💕'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Mini cupcake perfection 🧁'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Chocolate truffle dreams ✨'
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Wedding cake elegance 👰'
    },
    {
      id: 5,
      image: 'https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Rainbow birthday magic 🌈'
    },
    {
      id: 6,
      image: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Fusion flavors delight 🥭'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-white to-blush-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Instagram className="text-pink-500 mr-3" size={40} />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-charcoal-800">
              @relishious_
            </h2>
          </div>
          <p className="text-lg text-charcoal-600 max-w-2xl mx-auto">
            Follow our journey and get inspired by our latest creations
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post) => (
            <div
              key={post.id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white text-sm font-medium mb-2">
                    {post.caption}
                  </p>
                  <div className="flex items-center">
                    <ExternalLink className="text-white mr-2" size={16} />
                    <span className="text-white text-xs">View on Instagram</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://instagram.com/relishious_"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full text-lg font-medium hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <Instagram className="mr-2" size={20} />
            Follow @relishious_
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;