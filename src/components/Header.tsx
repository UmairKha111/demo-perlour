import { useState, useEffect } from 'react';
import { Menu, X, Instagram, Phone, MapPin, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_INFO } from '../data';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavClick, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'academy', label: 'Academy' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'book', label: 'Book Now' }
  ];

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-lux-dark/95 backdrop-blur-md border-b border-lux-gold/10 py-3 shadow-xl' 
          : 'bg-gradient-to-b from-lux-dark/90 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand Emblem - High-end Digital Replication */}
          <div 
            id="brand-logo-container"
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onNavClick('hero')}
          >
            {/* The Instagram-inspired gradient circle border logo */}
            <div className="relative w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shadow-md transform transition-transform group-hover:scale-105 duration-300">
              <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center overflow-hidden">
                <span className="text-lux-dark font-serif font-bold text-xs leading-none tracking-tight">N</span>
                <span className="text-lux-dark font-serif font-bold text-xs leading-none tracking-tight -mt-0.5">G</span>
              </div>
            </div>
            
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg text-white leading-none tracking-wider group-hover:text-lux-gold transition-colors">
                NAMITA GARG
              </span>
              <span className="text-[10px] uppercase font-sans tracking-[0.25em] text-lux-rose font-medium mt-0.5">
                MAKEOVER &amp; ACADEMY
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavClick(item.id)}
                className={`text-sm font-sans tracking-[0.15em] uppercase font-medium transition-colors cursor-pointer relative py-1 ${
                  activeSection === item.id 
                    ? 'text-lux-gold font-semibold' 
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-lux-gold via-lux-rose to-lux-pink"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* CTA & Social Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={BRAND_INFO.instagramURL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-300 hover:text-lux-rose transition-colors hover:scale-105 transform duration-200"
              title="Follow on Instagram"
            >
              <Instagram size={18} />
            </a>
            <button
              onClick={() => onNavClick('book')}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-lux-gold/30 hover:border-lux-gold text-xs font-sans tracking-widest uppercase font-semibold text-lux-gold bg-lux-gold/10 hover:bg-lux-gold hover:text-lux-dark transition-all cursor-pointer shadow-lg"
            >
              <Sparkles size={13} />
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center gap-3">
            <a
              href={`https://wa.me/${BRAND_INFO.phone.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-lux-rose hover:text-white"
            >
              <Phone size={18} />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white hover:text-lux-gold focus:outline-none cursor-pointer"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-lux-charcoal/98 border-b border-lux-gold/10 shadow-2xl overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setIsOpen(false);
                    onNavClick(item.id);
                  }}
                  className={`block w-full text-left px-3 py-2 text-base font-sans tracking-[0.1em] uppercase font-medium rounded-lg transition-colors ${
                    activeSection === item.id
                      ? 'bg-lux-gold/10 text-lux-gold border-l-2 border-lux-gold'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-gray-800 flex items-center justify-between px-3">
                <span className="text-[11px] text-gray-400 font-sans tracking-wide flex items-center gap-1.5">
                  <MapPin size={12} className="text-lux-rose" />
                  Chinhat, Lucknow
                </span>
                <a
                  href={BRAND_INFO.instagramURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-lux-rose tracking-wider uppercase font-semibold hover:text-white"
                >
                  <Instagram size={14} />
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
