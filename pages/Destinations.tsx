import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';

const Destinations: React.FC = () => {
  const { destinations } = useData();

  return (
    <div className="pt-24 min-h-screen bg-slate-50 pb-20">
      <div className="bg-slate-900 text-white py-20 mb-12">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-serif mb-4">Our Destinations</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Hand-picked locations offering the pinnacle of comfort, culture, and adventure.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {destinations.map((dest, idx) => (
            <motion.div 
              key={dest.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64">
                <img src={dest.image} alt={dest.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <div>
                    <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">{dest.region}</span>
                    <h3 className="text-white text-2xl font-serif">{dest.title}</h3>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <p className="text-slate-600 mb-6 leading-relaxed text-sm">{dest.description}</p>
                
                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase text-slate-400 mb-3 tracking-wider">Highlights</h4>
                  <div className="flex flex-wrap gap-2">
                    {dest.features.map((feature, i) => (
                      <span key={i} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-medium">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100">
                  <div>
                    <span className="block text-xs text-slate-400">Per Person</span>
                    <span className="text-xl font-bold text-slate-900">${dest.price.toLocaleString()}</span>
                  </div>
                  <button className="bg-slate-900 text-white px-6 py-2 rounded text-sm uppercase tracking-wider font-semibold hover:bg-amber-500 hover:text-slate-900 transition-colors">
                    Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Destinations;
