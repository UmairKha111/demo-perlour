import React, { useState, useEffect } from 'react';
import { MessageCircle, Sparkles, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_INFO } from '../data';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [quickMsg, setQuickMsg] = useState('');

  useEffect(() => {
    // Show a gentle invite tooltip after 3 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleSendCustomInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = quickMsg || 'Hi Namita! I am visiting your portfolio and would like to inquire about booking a makeover session. Please guide me!';
    const encoded = encodeURIComponent(msg);
    const cleanedNum = BRAND_INFO.phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanedNum}?text=${encoded}`, '_blank');
    setIsOpen(false);
    setQuickMsg('');
  };

  const suggestions = [
    'Bridal HD Makeup pricing?',
    'Academy batch starting dates?',
    'Nail Extensions booking?'
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
      
      {/* Expanded Quick Message Frame */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="w-80 bg-lux-charcoal border border-lux-gold/20 rounded-2xl shadow-2xl overflow-hidden text-left"
          >
            
            {/* Header portion resembling WhatsApp */}
            <div className="bg-[#075e54] p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center font-serif text-lux-dark font-bold text-xs">
                    NG
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400 border border-[#075e54]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold font-sans">Namita Garg Makeover</h4>
                  <p className="text-[10px] text-green-150 font-sans">Typically replies in 15 mins</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Simulated Chat workspace */}
            <div className="p-4 bg-[#0b141a] max-h-60 overflow-y-auto space-y-3">
              <div className="bg-[#1b272f] rounded-lg p-3 text-xs text-gray-200">
                <p>Hello! Glad you visited our portfolio. How can I assist you with your gorgeous makeup look or academy training today? ✨</p>
              </div>

              {/* Suggestions bullets */}
              <div className="space-y-1.5 pt-1">
                <p className="text-[9px] uppercase tracking-wider text-gray-500 font-bold font-sans">Quick Suggesions:</p>
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => setQuickMsg(`Hi Namita! I would like to inquire about: ${sug}`)}
                      className="text-[10px] bg-lux-dark hover:bg-lux-gold/20 hover:text-lux-gold border border-white/5 py-1 px-2.5 rounded-full text-gray-300 transition-colors cursor-pointer"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Message input section */}
            <form onSubmit={handleSendCustomInquiry} className="p-3 bg-lux-charcoal border-t border-white/5 flex gap-2">
              <input
                type="text"
                value={quickMsg}
                onChange={(e) => setQuickMsg(e.target.value)}
                placeholder="Type your message..."
                className="flex-grow bg-lux-dark border border-white/10 rounded-xl py-2 px-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-lux-gold"
              />
              <button
                type="submit"
                className="p-2 ml-1 rounded-full bg-green-600 text-white hover:bg-green-500 cursor-pointer flex items-center justify-center shrink-0 transition-all hover:scale-105"
                title="Send over WhatsApp"
              >
                <Send size={15} />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Suggestive Floating Bubble Alert */}
      <AnimatePresence>
        {showTooltip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="bg-lux-gold text-lux-dark text-[11px] font-sans font-bold py-1.5 px-4 rounded-xl shadow-xl flex items-center gap-1.5 border border-white/20 select-none animate-bounce"
          >
            <Sparkles size={11} className="shrink-0" />
            <span>Chat directly with Namita!</span>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="text-lux-dark/60 hover:text-lux-dark ml-1 cursor-pointer font-bold"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Floating Action Trigger with active pulse indicator */}
      <motion.button
        onClick={() => {
          setIsOpen(!isOpen);
          setShowTooltip(false);
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center shadow-2xl cursor-pointer hover:bg-green-400 relative z-10 border-2 border-white/10"
        title="Quick Inquiry WhatsApp"
      >
        <MessageCircle size={28} className="animate-pulse" />
        
        {/* Pulsing online network signifier */}
        <span className="absolute -top-[1.5px] -right-[1.5px] w-3.5 h-3.5 rounded-full bg-emerald-400 border-[2px] border-lux-dark flex items-center justify-center">
          <span className="w-1 h-1 rounded-full bg-white block" />
        </span>
      </motion.button>

    </div>
  );
}
