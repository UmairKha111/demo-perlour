import { MapPin, Phone, Instagram, Clock, Heart, Sparkles, Navigation } from 'lucide-react';
import { BRAND_INFO } from '../data';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  
  const handleOpenMap = () => {
    const address = encodeURIComponent(BRAND_INFO.location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  };

  return (
    <footer id="footer" className="bg-lux-dark border-t border-white/5 py-16 relative overflow-hidden">
      
      {/* Decorative details */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-lux-gold/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/5">
          
          {/* Column 1: Brand intro */}
          <div className="lg:col-span-4 space-y-6 text-left">
            
            {/* Custom SVG/CSS logo integration */}
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavClick('hero')}>
              <div className="relative w-11 h-11 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
                <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center overflow-hidden">
                  <span className="text-lux-dark font-serif font-bold text-[10px] leading-none tracking-tight">N</span>
                  <span className="text-lux-dark font-serif font-bold text-[10px] leading-none tracking-tight -mt-0.5">G</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-base text-white tracking-wider group-hover:text-lux-gold transition-colors">
                  NAMITA GARG
                </span>
                <span className="text-[9px] uppercase font-sans tracking-[0.2em] text-lux-rose font-medium mt-0.5">
                  MAKEOVER &amp; ACADEMY
                </span>
              </div>
            </div>

            <p className="text-gray-400 text-xs font-sans leading-relaxed">
              Lucknow’s signature makeover lounge and master academy. Elevating natural beauty for brides and training students for top-tier beauty careers.
            </p>

            {/* Social channels suite */}
            <div className="flex items-center gap-3">
              <a
                href={BRAND_INFO.instagramURL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-lux-charcoal hover:bg-gradient-to-tr hover:from-yellow-500 hover:via-pink-500 hover:to-purple-600 text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300"
                title="Follow on Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href={`https://wa.me/${BRAND_INFO.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-lux-charcoal hover:bg-green-600 text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300"
                title="Chat on WhatsApp"
              >
                <Phone size={15} />
              </a>
            </div>

          </div>

          {/* Column 2: Navigation shortcuts */}
          <div className="lg:col-span-3 lg:col-start-6 space-y-4 text-left">
            <h4 className="text-xs uppercase tracking-widest font-sans font-bold text-lux-gold">
              Quick Shortcuts
            </h4>
            <ul className="space-y-2.5">
              {[
                { id: 'hero', label: 'Home Page' },
                { id: 'services', label: 'Service Gallery' },
                { id: 'academy', label: 'Beauty Academy' },
                { id: 'reviews', label: 'Kind Reviews' },
                { id: 'book', label: 'Premium Schedule' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavClick(link.id)}
                    className="text-xs text-gray-400 hover:text-white cursor-pointer font-sans transition-colors block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Destination details */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <h4 className="text-xs uppercase tracking-widest font-sans font-bold text-lux-gold">
              Our Location &amp; Hours
            </h4>
            
            <div className="space-y-3.5">
              
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-lux-rose mt-0.5 shrink-0" />
                <div className="text-xs font-sans text-gray-350">
                  <p className="font-bold text-white mb-0.5">Address Lounge:</p>
                  <p className="leading-relaxed">{BRAND_INFO.location}</p>
                  <button
                    onClick={handleOpenMap}
                    className="mt-2 text-[10px] uppercase tracking-widest text-lux-rose font-bold hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Navigation size={10} />
                    Get Directions
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <Clock size={16} className="text-lux-gold mt-0.5 shrink-0" />
                <div className="text-xs font-sans text-gray-350">
                  <p className="font-bold text-white mb-0.5">Business Timings:</p>
                  <p>Daily Open: 10:00 AM – 08:30 PM (Prior Appointment Suggested)</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Copy lines */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-gray-500">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name}. All Rights Reserved.</p>
          <div className="flex items-center gap-1.5 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition-all">
            <span>Crafted with</span>
            <Heart size={11} className="text-lux-rose fill-lux-rose" />
            <span>for Lucknow Brides</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
