import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, User } from 'lucide-react';
import { useData } from '../context/DataContext';

const Navbar: React.FC = () => {
  const { config } = useData();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = `fixed w-full z-50 transition-all duration-500 ease-in-out ${
    isScrolled || !isHomePage ? 'bg-slate-900 shadow-lg py-3' : 'bg-transparent py-6'
  }`;

  const linkClass = "text-white hover:text-amber-400 transition-colors uppercase tracking-widest text-xs font-semibold";
  const mobileLinkClass = "block text-white text-xl font-serif py-2 hover:text-amber-400";

  return (
    <nav className={navClass}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl md:text-3xl font-serif font-bold text-white tracking-wider flex items-center gap-2">
          <Globe className="w-6 h-6 text-amber-400" />
          <span style={{ color: isScrolled || !isHomePage ? 'white' : 'white' }}>{config.siteName}</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className={linkClass}>Home</Link>
          <Link to="/destinations" className={linkClass}>Destinations</Link>
          <Link to="/services" className={linkClass}>Services</Link>
          <Link to="/about" className={linkClass}>About</Link>
          <Link to="/contact" className={linkClass}>Contact</Link>
          <Link to="/admin" className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors text-xs">
             <User size={14} /> Admin
          </Link>
          <Link to="/destinations" className="bg-amber-500 hover:bg-amber-600 text-slate-900 px-5 py-2 rounded-full font-bold text-xs uppercase tracking-wider transition-all transform hover:scale-105">
            Book Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 shadow-xl border-t border-slate-800 p-6 flex flex-col space-y-4 animate-fade-in">
          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={mobileLinkClass}>Home</Link>
          <Link to="/destinations" onClick={() => setIsMobileMenuOpen(false)} className={mobileLinkClass}>Destinations</Link>
          <Link to="/services" onClick={() => setIsMobileMenuOpen(false)} className={mobileLinkClass}>Services</Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className={mobileLinkClass}>About</Link>
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className={mobileLinkClass}>Contact</Link>
          <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className={mobileLinkClass}>Admin</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
