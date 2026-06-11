import { GraduationCap, Award, Calendar, BookOpen, Sparkles, Check, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { COURSES_DATA, BRAND_INFO } from '../data';
import { Course } from '../types';

interface AcademyProps {
  onSelectCourseForBooking: (courseTitle: string) => void;
}

export default function Academy({ onSelectCourseForBooking }: AcademyProps) {
  
  const handleCourseWhatsAppInquiry = (course: Course) => {
    const defaultMsg = `Hi Namita! I am interested in joining your "Beauty Gurukul" Academy course: "${course.title}". Could you please provide the batch timings, total fees, and registration process? Thank you!`;
    const encoded = encodeURIComponent(defaultMsg);
    const phoneNumber = BRAND_INFO.phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${phoneNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section id="academy" className="py-24 bg-lux-dark relative overflow-hidden">
      
      {/* Decorative design details matching the brand logo gradient */}
      <div className="absolute top-1/4 right-[5%] w-96 h-96 rounded-full bg-yellow-500/3 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-[5%] w-96 h-96 rounded-full bg-purple-600/3 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro Split grid: Left Title & Right Badging */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-8 border-b border-white/5">
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lux-pink/10 border border-lux-pink/20">
              <GraduationCap size={14} className="text-lux-rose" />
              <span className="text-[10px] tracking-[0.2em] uppercase font-sans font-bold text-lux-rose">
                Beauty Gurukul Academy
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Master the Craft of <span className="text-transparent bg-clip-text bg-gradient-to-r from-lux-gold via-lux-rose to-lux-pink">Professional Beauty Style</span>
            </h2>
            <p className="text-gray-450 text-sm font-sans max-w-xl">
              Turn your passion into a certified high-earning career. Learn elite bridal makeup art, hairdressing, styling formulations, and modern beauty salon management with direct hands-on practice.
            </p>
          </div>
          
          <div className="lg:col-span-5 flex flex-wrap gap-4 justify-start lg:justify-end">
            <div className="flex items-center gap-3 bg-lux-charcoal/80 border border-white/5 px-4 py-3 rounded-xl">
              <Award className="text-lux-gold shrink-0" size={24} />
              <div className="text-left">
                <p className="text-[10px] font-sans uppercase tracking-widest text-gray-400">Certification</p>
                <p className="text-xs font-sans font-bold text-white">Government Recognized Portfolio</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-lux-charcoal/80 border border-white/5 px-4 py-3 rounded-xl">
              <BookOpen className="text-lux-rose shrink-0" size={24} />
              <div className="text-left">
                <p className="text-[10px] font-sans uppercase tracking-widest text-gray-400">Methodology</p>
                <p className="text-xs font-sans font-bold text-white">100% Hands-on Models Sessions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Course Cards Grid */}
        <div className="space-y-12">
          {COURSES_DATA.map((course, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-lux-charcoal/45 rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/5 hover:border-lux-rose/15 transition-all duration-300 shadow-xl`}
              >
                
                {/* Photo frame */}
                <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'} relative overflow-hidden rounded-2xl aspect-video lg:aspect-[4/3] bg-lux-dark border border-white/5`}>
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transform hover:scale-103 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-lux-dark/80 via-transparent to-transparent" />
                  
                  {/* Badges on photograph */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="bg-lux-dark/95 backdrop-blur-md text-lux-gold text-[9px] font-sans font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-lux-gold/20">
                      {course.level}
                    </span>
                    <span className="bg-lux-dark/95 backdrop-blur-md text-lux-rose text-[9px] font-sans font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-lux-rose/20 flex items-center gap-1.5">
                      <Calendar size={10} />
                      {course.duration}
                    </span>
                  </div>
                </div>

                {/* Structured text specifications details */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'} space-y-6 text-left lg:px-6`}>
                  <div className="space-y-3">
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white hover:text-lux-gold transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-gray-400 text-xs sm:text-sm font-sans leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  {/* Core curriculum checklist */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-sans uppercase tracking-[0.2em] text-lux-gold font-bold">
                      What you will master:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {course.curriculum.map((topic, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-gray-300 font-sans">
                          <ChevronRight size={14} className="text-lux-rose shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Course call to actions */}
                  <div className="pt-6 border-t border-white/5 flex flex-wrap gap-4 items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 font-sans">
                      <span className="inline-block w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                      <span>Next batch starting next week (limited slots)</span>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button
                        onClick={() => handleCourseWhatsAppInquiry(course)}
                        className="flex-1 sm:flex-initial text-center py-2.5 px-5 rounded-full border border-green-800/30 text-green-400 bg-green-950/20 hover:bg-green-600/25 text-xs font-sans font-bold tracking-widest uppercase transition-all cursor-pointer"
                      >
                        Inquire Details
                      </button>
                      <button
                        onClick={() => onSelectCourseForBooking(course.title)}
                        className="flex-1 sm:flex-initial text-center py-2.5 px-5 rounded-full bg-gradient-to-r from-lux-gold to-lux-rose hover:shadow-lg text-lux-dark text-xs font-sans font-bold tracking-widest uppercase transition-all cursor-pointer flex items-center justify-center gap-1"
                      >
                        Enroll Online
                      </button>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
