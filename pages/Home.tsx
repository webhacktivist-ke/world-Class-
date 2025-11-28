import React from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Star } from 'lucide-react';
import { useData } from '../context/DataContext';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const { destinations, config } = useData();
  const featuredDestinations = destinations.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/15/1920/1080" 
            alt="Luxury Travel" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-amber-400 uppercase tracking-[0.3em] text-sm mb-4 font-bold">The World Awaits</h2>
            <h1 className="text-5xl md:text-7xl font-serif font-medium mb-8 leading-tight">
              Discover the Art of <br />
              <span className="italic">Luxury Travel</span>
            </h1>
          </motion.div>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 p-2 md:p-4 rounded-lg max-w-4xl mx-auto flex flex-col md:flex-row gap-2"
          >
            <div className="flex-1 bg-white flex items-center px-4 py-3 rounded">
              <Search className="text-slate-400 w-5 h-5 mr-3" />
              <input type="text" placeholder="Where to?" className="w-full outline-none text-slate-800 placeholder-slate-400" />
            </div>
            <div className="flex-1 bg-white flex items-center px-4 py-3 rounded">
              <input type="text" placeholder="Dates" className="w-full outline-none text-slate-800 placeholder-slate-400" onFocus={(e) => e.target.type = 'date'} />
            </div>
            <div className="w-full md:w-auto">
              <button 
                className="w-full md:w-auto h-full px-8 py-3 rounded font-bold uppercase tracking-wider text-sm transition-colors"
                style={{ backgroundColor: config.accentColor, color: '#0f172a' }}
              >
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-serif text-slate-900 mb-4">Featured Destinations</h2>
              <div className="h-1 w-20 bg-amber-400"></div>
            </div>
            <Link to="/destinations" className="hidden md:flex items-center text-slate-600 hover:text-amber-600 font-semibold tracking-wide uppercase text-sm transition">
              View All <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDestinations.map((dest) => (
              <motion.div 
                key={dest.id}
                whileHover={{ y: -10 }}
                className="group cursor-pointer bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-72 overflow-hidden">
                  <img src={dest.image} alt={dest.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold uppercase tracking-wider text-slate-900">
                    {dest.region}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-serif text-slate-900 mb-2 group-hover:text-amber-600 transition">{dest.title}</h3>
                  <p className="text-slate-500 mb-6 line-clamp-2 leading-relaxed">{dest.description}</p>
                  <div className="flex justify-between items-center border-t border-slate-100 pt-6">
                    <span className="text-slate-400 text-sm">Starting from</span>
                    <span className="text-xl font-bold text-slate-900">${dest.price.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-amber-400 uppercase tracking-widest text-sm font-bold mb-4">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Curated Experiences,<br/>Unmatched Luxury.</h3>
            <p className="text-slate-400 mb-8 text-lg leading-relaxed">
              We don't just book trips; we craft personal legacies. From private jet charters to exclusive access at world wonders, our concierge service ensures every detail is flawless.
            </p>
            <ul className="space-y-4">
              {['24/7 Global Concierge', 'Exclusive VIP Access', 'Handpicked Luxury Villas'].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                    <Star className="w-4 h-4 text-amber-400" />
                  </div>
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            <img src="https://picsum.photos/id/408/800/1200" alt="Luxury Interior" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
