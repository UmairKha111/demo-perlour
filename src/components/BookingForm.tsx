import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, CheckSquare, MessageSquare, ArrowRight, Sparkles, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO, SERVICES_DATA, COURSES_DATA } from '../data';

interface BookingFormProps {
  preSelectedService: string;
}

export default function BookingForm({ preSelectedService }: BookingFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '12:00',
    service: '',
    notes: '',
    agreement: true,
  });

  const [submitted, setSubmitted] = useState(false);

  // Sync state if a service/course gets selected elsewhere
  useEffect(() => {
    if (preSelectedService) {
      setFormData((prev) => ({ ...prev, service: preSelectedService }));
      const formEl = document.getElementById('book');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [preSelectedService]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  // Compile WhatsApp message structure
  const compileWhatsAppMessage = () => {
    const { name, phone, date, time, service, notes } = formData;
    return `✨ *NEW BOOKING REQUEST* ✨

*Client Details:*
👤 Name: ${name || 'Not specified'}
📞 Contact: ${phone || 'Not specified'}

*Service Requested:*
💅 Service/Course: ${service || 'General Inquiry'}

*Preferred Schedule:*
📅 Date: ${date || 'To be scheduled'}
⏰ Time: ${time || 'To be scheduled'}

*Custom Notes:*
💬 ${notes || 'No extra notes provided.'}

_Sent via Namita Garg Makeover Web Portal_`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your Name and Contact Number.');
      return;
    }

    const compiledText = compileWhatsAppMessage();
    const encodedText = encodeURIComponent(compiledText);
    const cleanedBusinessNo = BRAND_INFO.phone.replace(/[^0-9]/g, '');
    
    // Smooth submit feedback
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      window.open(`https://wa.me/${cleanedBusinessNo}?text=${encodedText}`, '_blank');
    }, 1000);
  };

  return (
    <section id="book" className="py-24 bg-lux-charcoal relative overflow-hidden">
      
      {/* Decorative vector background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[500px] border border-lux-gold/5 rounded-[50px] rotate-12 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="flex items-center justify-center gap-2">
            <div className="h-[1px] w-8 bg-lux-gold/40" />
            <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-lux-gold font-bold">
              Instant Scheduling
            </span>
            <div className="h-[1px] w-8 bg-lux-gold/40" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Book Your Date Now
          </h2>
          <p className="text-gray-400 text-sm font-sans">
            Secure your bridal schedule or enroll in elite Beauty Gurukul training. Submit your details below to continue booking instantly on WhatsApp.
          </p>
        </div>

        {/* Double Column Grid: Form & Preview Deck */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Easy Request Form */}
          <div className="lg:col-span-7 bg-lux-dark/60 rounded-3xl p-6 sm:p-10 border border-white/5 shadow-2xl text-left">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Client Name Input */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider font-sans font-bold text-gray-400">
                  Full Name <span className="text-lux-rose">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lux-gold/70" size={16} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full bg-lux-charcoal/50 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-lux-gold font-sans transition-colors"
                  />
                </div>
              </div>

              {/* Client WhatsApp Number Input */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider font-sans font-bold text-gray-400">
                  WhatsApp Contact Number <span className="text-lux-rose">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lux-gold/70" size={16} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="e.g., +91 98765 43210"
                    className="w-full bg-lux-charcoal/50 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-lux-gold font-sans transition-colors"
                  />
                </div>
              </div>

              {/* Service Selection dropdown */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider font-sans font-bold text-gray-400">
                  Select Service or Academy Course
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lux-gold/70 font-sans text-xs">💅</span>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-lux-charcoal/55 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-lux-gold font-sans transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-lux-charcoal">-- Select an Option --</option>
                    <option value="General Inquiry" className="bg-lux-charcoal">General Service Inquiry</option>
                    <optgroup label="Makeover Packages" className="bg-lux-charcoal text-lux-gold">
                      {SERVICES_DATA.map((srv) => (
                        <option key={srv.id} value={srv.title} className="bg-lux-charcoal text-white">
                          {srv.title} ({srv.priceRange})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Academy Training" className="bg-lux-charcoal text-lux-rose">
                      {COURSES_DATA.map((crs) => (
                        <option key={crs.id} value={crs.title} className="bg-lux-charcoal text-white">
                          {crs.title} ({crs.duration})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              </div>

              {/* Date & Time Picker */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider font-sans font-bold text-gray-400">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lux-gold/70" size={16} />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-lux-charcoal/50 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-lux-gold font-sans transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-wider font-sans font-bold text-gray-400">
                    Preferred Time
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lux-gold/70" size={16} />
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full bg-lux-charcoal/50 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-lux-gold font-sans transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Special instructions / message */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider font-sans font-bold text-gray-400">
                  Custom Notes / Inquiries
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-3.5 top-4 text-lux-gold/70" size={16} />
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="e.g. skin conditions, pre-bridal requirements, batch details..."
                    className="w-full bg-lux-charcoal/50 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-lux-gold font-sans transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Compliance checklist */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="agreement"
                  id="agreement"
                  checked={formData.agreement}
                  onChange={handleCheckboxChange}
                  className="mt-1 accent-lux-gold rounded cursor-pointer"
                />
                <label htmlFor="agreement" className="text-xs text-gray-400 font-sans leading-normal cursor-pointer select-none">
                  I agree to send this structured enquiry to Namita Garg’s official WhatsApp business workspace for direct reservation assistance.
                </label>
              </div>

              {/* Submission CTA button */}
              <button
                type="submit"
                disabled={submitted}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-lux-gold via-lux-rose to-lux-pink hover:shadow-[0_0_20px_rgba(223,177,91,0.35)] text-lux-dark font-sans text-xs tracking-widest uppercase font-bold transition-all transform hover:scale-[1.01] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:scale-100"
              >
                {submitted ? (
                  <>
                    <Sparkles size={14} className="animate-spin text-lux-dark" />
                    Opening WhatsApp...
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Confirm &amp; Send Inquiry
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Right Column: Pre-compiled WhatsApp Preview Card */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="bg-lux-charcoal p-6 sm:p-8 rounded-3xl border border-white/5 space-y-6 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[9px] uppercase tracking-[0.25em] text-lux-gold font-sans font-bold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                  Live WhatsApp Preview
                </span>
                <p className="text-xs text-gray-400 font-sans mt-2">
                  This visual representation reflects exactly how your customized booking and contact request will arrive in Namita Garg's workspace.
                </p>

                {/* Precompiled message frame resembling genuine WhatsApp bubbles */}
                <div className="bg-[#0b141a] rounded-2xl p-5 border border-white/5 mt-5 font-mono text-[11px] leading-relaxed text-gray-300 relative text-left">
                  
                  {/* Mock Chat Header */}
                  <div className="flex items-center gap-2 pb-3 mb-3 border-b border-white/5">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    <span className="font-sans font-bold text-xs text-white">To: Namita Garg Makeover</span>
                  </div>

                  <div className="whitespace-pre-wrap select-none">
                    {compileWhatsAppMessage()}
                  </div>

                  {/* Decorative corner tag */}
                  <span className="absolute bottom-3 right-3 text-[9px] text-gray-500 font-sans">
                    12:00 PM ✓✓
                  </span>
                </div>
              </div>

              {/* Informative summary tags */}
              <div className="pt-6 border-t border-white/5 space-y-3 text-left">
                <div className="flex items-start gap-2 text-xs text-gray-300 font-sans">
                  <div className="w-5 h-5 rounded-full bg-lux-gold/10 flex items-center justify-center text-lux-gold shrink-0 font-bold">1</div>
                  <p>Check or adjust your preferred dates/times of makeover.</p>
                </div>
                <div className="flex items-start gap-2 text-xs text-gray-300 font-sans">
                  <div className="w-5 h-5 rounded-full bg-lux-rose/10 flex items-center justify-center text-lux-rose shrink-0 font-bold">2</div>
                  <p>Open WhatsApp dynamically in one-click.</p>
                </div>
                <div className="flex items-start gap-2 text-xs text-gray-300 font-sans">
                  <div className="w-5 h-5 rounded-full bg-lux-pink/10 flex items-center justify-center text-lux-pink shrink-0 font-bold">3</div>
                  <p>Our Lucknow desk will confirm availability instantly!</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
