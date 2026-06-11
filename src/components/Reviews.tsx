import { Star, Quote, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { REVIEWS_DATA } from '../data';

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-lux-dark relative overflow-hidden">
      
      {/* Decorative vectors */}
      <div className="absolute top-1/2 left-0 w-84 h-84 rounded-full bg-lux-pink/3 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-84 h-84 rounded-full bg-lux-gold/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1px] w-8 bg-lux-gold/40" />
            <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-lux-rose font-bold">
              Kind Words
            </span>
            <div className="h-[1px] w-8 bg-lux-gold/40" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Client Experiences
          </h2>
          <p className="text-gray-400 text-sm font-sans">
            Read stories of stunning makeovers and successful careers built directly by Beauty Gurukul Academy graduates in Lucknow.
          </p>
        </div>

        {/* Testimonials List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REVIEWS_DATA.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-lux-charcoal/60 rounded-3xl p-8 border border-white/5 relative flex flex-col justify-between hover:border-lux-rose/20 transition-all duration-300 group"
            >
              
              {/* Decorative quote icon */}
              <div className="absolute top-6 right-8 text-white/5 group-hover:text-lux-rose/10 transition-colors duration-300">
                <Quote size={56} />
              </div>

              <div className="space-y-6">
                
                {/* 5-Star Ratings */}
                <div className="flex items-center gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-lux-gold text-lux-gold" />
                  ))}
                </div>

                {/* Review Message Text */}
                <p className="text-gray-305 text-sm font-sans leading-relaxed relative z-10 italic">
                  "{review.comment}"
                </p>

              </div>

              {/* Client specs footer block */}
              <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                
                {/* Avatar / Name */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-lux-gold/10 border border-lux-gold/20 flex items-center justify-center font-serif text-sm font-bold text-lux-gold">
                    {review.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-sans font-bold text-white tracking-wide">
                      {review.name}
                    </p>
                    <p className="text-[10px] text-gray-400 font-sans mt-0.5">
                      Completed: <span className="text-lux-rose font-medium">{review.serviceReceived}</span>
                    </p>
                  </div>
                </div>

                {/* Role badge */}
                <span className="text-[9px] uppercase tracking-widest font-sans font-bold text-lux-gold bg-lux-gold/10 px-2.5 py-1 rounded-full border border-lux-gold/15">
                  {review.role}
                </span>

              </div>

            </motion.div>
          ))}
        </div>

        {/* Love Accent tagline */}
        <div className="mt-16 flex items-center justify-center gap-3 text-xs text-gray-400 font-sans tracking-wide">
          <Heart size={14} className="text-lux-pink animate-pulse" />
          <span>Proudly celebrating over 100+ flawless transformations in Uttar Pradesh.</span>
        </div>

      </div>
    </section>
  );
}
