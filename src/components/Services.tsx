import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, MessageCircle, CalendarClock, CheckCircle } from 'lucide-react';
import { SERVICES_DATA, BRAND_INFO } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

export default function Services({ onSelectServiceForBooking }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'makeup' | 'hair' | 'nails' | 'salon'>('all');

  const filteredServices = SERVICES_DATA.filter((service) => {
    if (activeTab === 'all') return true;
    return service.category === activeTab;
  });

  const handleWhatsAppInquiry = (service: Service) => {
    const defaultMsg = `Hello Namita Garg Makeover! I am interested in inquiring about your "${service.title}" package. Could you please share more details, pricing, and availability? Thank you.`;
    const encoded = encodeURIComponent(defaultMsg);
    const phoneNumber = BRAND_INFO.phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${phoneNumber}?text=${encoded}`, '_blank');
  };

  const tabs: { id: 'all' | 'makeup' | 'hair' | 'nails' | 'salon'; label: string }[] = [
    { id: 'all', label: 'All Services' },
    { id: 'makeup', label: 'Makeups' },
    { id: 'hair', label: 'Hair Design' },
    { id: 'nails', label: 'Nails Suite' },
    { id: 'salon', label: 'Nail/Skin Care' }
  ];

  return (
    <section id="services" className="py-24 bg-lux-charcoal relative overflow-hidden">
      
      {/* Decorative backdrop glow */}
      <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-lux-rose/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-80 h-80 rounded-full bg-lux-gold/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1px] w-8 bg-lux-gold/40" />
            <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-lux-gold font-bold">
              Signature Portfolios
            </span>
            <div className="h-[1px] w-8 bg-lux-gold/40" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Our Elite Services
          </h2>
          <p className="text-gray-400 text-sm font-sans">
            Every styling session is custom constructed using ultra-premium makeup lines and designed to reflect your authentic grace.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-sans tracking-widest uppercase font-semibold cursor-pointer transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-lux-gold via-lux-rose to-lux-pink text-lux-dark shadow-lg scale-102 font-bold'
                  : 'bg-lux-dark/40 text-gray-400 border border-white/5 hover:border-lux-gold/30 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group flex flex-col justify-between bg-lux-dark/60 rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-lux-gold/25 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                
                {/* Photo frame with smooth scaling */}
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-lux-charcoal">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-108"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-lux-dark via-transparent to-transparent opacity-60" />
                    
                    {/* Price Tag badge */}
                    <span className="absolute top-4 right-4 bg-lux-dark/80 backdrop-blur-md text-lux-gold text-[10px] font-sans font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-lux-gold/20">
                      {service.priceRange}
                    </span>
                  </div>

                  {/* Core copy block */}
                  <div className="p-6 space-y-4">
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase font-sans tracking-widest text-lux-rose font-bold">
                        {service.category} makeover
                      </span>
                      <h3 className="font-serif text-xl font-bold text-white group-hover:text-lux-gold transition-colors">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-gray-400 text-xs font-sans leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features checklist bullets */}
                    <ul className="space-y-2 pt-2 border-t border-white/5">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-[11px] text-gray-300 font-sans">
                          <CheckCircle size={13} className="text-lux-gold mt-0.5 shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Actions bottom suite */}
                <div className="p-6 pt-0 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => handleWhatsAppInquiry(service)}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-green-950/20 hover:bg-green-600/25 border border-green-800/30 text-green-400 hover:text-green-300 text-xs font-sans font-bold tracking-wider transition-colors cursor-pointer"
                      title="Quick Chat Inquiry"
                    >
                      <MessageCircle size={14} />
                      WhatsApp
                    </button>
                    
                    <button
                      onClick={() => onSelectServiceForBooking(service.title)}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-lux-gold/10 hover:bg-lux-gold text-lux-gold hover:text-lux-dark border border-lux-gold/20 hover:border-transparent text-xs font-sans font-bold tracking-wider transition-all cursor-pointer"
                    >
                      <CalendarClock size={14} />
                      Pre-book
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
