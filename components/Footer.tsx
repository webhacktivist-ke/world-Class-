import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin, Twitter, MapPin, Mail, Phone } from 'lucide-react';
import { useData } from '../context/DataContext';

const Footer: React.FC = () => {
  const { config } = useData();

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-serif text-white mb-6 tracking-wide">{config.siteName}</h3>
          <p className="mb-6 text-sm leading-relaxed">
            Curating unforgettable journeys for the discerning traveler. 
            Experience the world in unparalleled luxury.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-white hover:text-amber-400 transition"><Instagram size={20} /></a>
            <a href="#" className="text-white hover:text-amber-400 transition"><Facebook size={20} /></a>
            <a href="#" className="text-white hover:text-amber-400 transition"><Linkedin size={20} /></a>
            <a href="#" className="text-white hover:text-amber-400 transition"><Twitter size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-serif text-lg mb-6">Discover</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/destinations" className="hover:text-amber-400 transition">Destinations</Link></li>
            <li><Link to="/services" className="hover:text-amber-400 transition">Services</Link></li>
            <li><Link to="/blog" className="hover:text-amber-400 transition">Travel Journal</Link></li>
            <li><Link to="/about" className="hover:text-amber-400 transition">Our Story</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-serif text-lg mb-6">Concierge</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-amber-400 mt-1 shrink-0" />
              <span>123 Luxury Lane, Suite 100<br />Beverly Hills, CA 90210</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-amber-400 shrink-0" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-amber-400 shrink-0" />
              <span>{config.contactEmail}</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-serif text-lg mb-6">Newsletter</h4>
          <p className="text-xs mb-4">Subscribe for exclusive offers and travel inspiration.</p>
          <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="bg-slate-900 border border-slate-800 px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400 transition"
            />
            <button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-3 text-sm uppercase tracking-widest transition">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-slate-900 text-center text-xs tracking-widest">
        &copy; {new Date().getFullYear()} {config.siteName}. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
