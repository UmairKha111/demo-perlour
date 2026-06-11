import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Academy from './components/Academy';
import Reviews from './components/Reviews';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [preSelectedService, setPreSelectedService] = useState('');

  // Handle smooth navigation clicks and scroll specific section into view
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Pre-select service/course and scroll down to the booking form automatically
  const handlePreSelectService = (title: string) => {
    setPreSelectedService(title);
    setTimeout(() => {
      const bookElement = document.getElementById('book');
      if (bookElement) {
        bookElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  // Active section spy on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'academy', 'reviews', 'book'];
      const scrollPosition = window.scrollY + 160;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-lux-dark text-white selection:bg-lux-gold selection:text-lux-dark">
      
      {/* Dynamic Header Block */}
      <Header onNavClick={handleNavClick} activeSection={activeSection} />

      {/* Hero Showcase Display */}
      <Hero onNavClick={handleNavClick} />

      {/* Services Portfolio Gallery */}
      <Services onSelectServiceForBooking={handlePreSelectService} />

      {/* Beauty Gurukul Academy Training Block */}
      <Academy onSelectCourseForBooking={handlePreSelectService} />

      {/* Real-world client reviews */}
      <Reviews />

      {/* Personalized Booking Request Form */}
      <BookingForm preSelectedService={preSelectedService} />

      {/* Footer information section */}
      <Footer onNavClick={handleNavClick} />

      {/* Floating interactive WhatsApp floating button wrapper */}
      <WhatsAppButton />

    </div>
  );
}
