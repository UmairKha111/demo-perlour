import { ArrowRight, Award, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO, SERVICES_DATA } from '../data';

interface HeroProps {
  onNavClick: (sectionId: string) => void;
}

export default function Hero({ onNavClick }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-screen bg-lux-dark flex items-center pt-24 overflow-hidden">
      
      {/* Background ambient accents matching the brand logo colors (gold to pink/purple) */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-lux-gold/5 blur-[120px]" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 rounded-full bg-lux-pink/5 blur-[140px]" />
      
      {/* Structural layout container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Block: Elite content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lux-gold/10 border border-lux-gold/20"
            >
              <Sparkles size={14} className="text-lux-gold animate-pulse" />
              <span className="text-[10px] tracking-[0.2em] uppercase font-sans font-semibold text-lux-gold">
                Premium Makeup Artist &amp; Salon Academy
              </span>
            </motion.div>

            {/* Typography focusing on Playfair Display & clean, modern Sans-serif */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-serif text-4xl sm:text-5xl md:text-6xl text-white leading-[1.1] font-bold"
              >
                Let Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-lux-gold via-lux-rose to-lux-pink">Inner Grace</span> Shine Out
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-gray-350 text-sm sm:text-base font-sans leading-relaxed max-w-xl"
              >
                Experience world-class bridal makeovers, signature event transformations, or learn professional beauty art at <strong>Beauty Gurukul</strong>, Lucknow's leading makeup training facility. Hosted personally by elite bridal artist <strong>Namita Garg</strong>.
              </motion.p>
            </div>

            {/* Micro badges & local focus */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-4 items-center text-xs text-gray-300 font-sans tracking-wide"
            >
              <div className="flex items-center gap-2 bg-lux-charcoal/50 px-4 py-2 rounded-lg border border-white/5">
                <MapPin size={14} className="text-lux-pink animate-bounce" />
                <span>Chinhat, Lucknow, UP</span>
              </div>
              <div className="flex items-center gap-2 bg-lux-charcoal/50 px-4 py-2 rounded-lg border border-white/5">
                <Award size={14} className="text-lux-gold" />
                <span>100+ Royal Brides Customized</span>
              </div>
              <div className="flex items-center gap-2 bg-lux-charcoal/50 px-4 py-2 rounded-lg border border-white/5">
                <GraduationCap size={14} className="text-lux-rose" />
                <span>Makeup &amp; Salon Training Courses</span>
              </div>
            </motion.div>

            {/* Elite Actions Layout */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => onNavClick('services')}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-lux-gold via-lux-rose to-lux-pink text-lux-dark font-sans text-xs tracking-widest uppercase font-bold hover:shadow-[0_0_20px_rgba(223,177,91,0.4)] hover:scale-[1.02] transform transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                Our Portfolios
                <ArrowRight size={13} />
              </button>
              
              <button
                onClick={() => onNavClick('academy')}
                className="px-8 py-4 rounded-full border border-white/20 hover:border-lux-gold text-white font-sans text-xs tracking-widest uppercase font-bold hover:bg-white/5 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                Join Academy Courses
              </button>
            </motion.div>

            {/* Quick Counters Grid */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              {BRAND_INFO.stats.map((stat, i) => (
                <div key={i} className="text-left">
                  <div className="text-2xl sm:text-3xl font-serif font-bold text-lux-gold leading-none">
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-widest mt-1.5 font-sans">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Right Block: Luxury Showcase Frame */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Elegant outer layout framework */}
            <div className="absolute inset-0 border border-lux-gold/10 rounded-2xl transform rotate-3 scale-102 pointer-events-none" />
            <div className="absolute inset-0 border border-lux-rose/10 rounded-2xl transform -rotate-3 scale-98 pointer-events-none" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative rounded-2xl overflow-hidden aspect-[4/5] w-full max-w-sm sm:max-w-md shadow-2xl border-4 border-lux-charcoal/80"
            >
              <img
                src={SERVICES_DATA[0].image}
                alt="Signature Bridal Makeup by Namita Garg"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Glowing decorative gradient strip overlay */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-lux-dark/95 via-lux-dark/40 to-transparent p-6 flex flex-col justify-end">
                <span className="text-[9px] tracking-[0.25em] uppercase font-sans font-bold text-lux-gold">
                  In Focus
                </span>
                <p className="font-serif text-lg text-white font-medium mt-1">
                  Traditional Royal Bridal Makeup
                </p>
                <div className="w-12 h-1 bg-gradient-to-r from-lux-gold via-lux-rose to-lux-pink mt-2 rounded-full" />
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
