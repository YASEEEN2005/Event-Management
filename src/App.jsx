import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';

// Modular Component Imports
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import FeaturedEvents from './components/FeaturedEvents';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Clients from './components/Clients';
import Blog from './components/Blog';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import SocialFloatingButtons from './components/SocialFloatingButtons';
import QuoteModal from './components/QuoteModal';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // premium inertia easing
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Keep global lenis reference for programmatic scrolling
    window.lenisInstance = lenis;

    return () => {
      lenis.destroy();
    };
  }, []);

  // Monitor Scrolling to update active section in Navbar
  useEffect(() => {
    const handleScrollObserver = () => {
      const scrollPosition = window.scrollY + 200; // offset for triggers
      const sections = ['hero', 'about', 'services', 'events', 'gallery', 'blog', 'contact'];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollObserver);
    return () => window.removeEventListener('scroll', handleScrollObserver);
  }, []);

  // Programmatic smooth scroll to section
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element && window.lenisInstance) {
      window.lenisInstance.scrollTo(element, {
        offset: -40,
        duration: 1.5,
      });
    } else if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-[#050505] text-white min-h-screen selection:bg-[#C89B5A] selection:text-black">
      
      {/* Luxury Film Grain Texture Overlay */}
      <div className="luxury-grain pointer-events-none" />

      {/* Premium Cursor trailing dot & ring */}
      <CustomCursor />

      {/* Floating Pill Navbar */}
      <Navbar
        onQuoteClick={() => setIsQuoteOpen(true)}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />

      {/* Hero Section */}
      <Hero
        onExploreEvents={() => scrollToSection('events')}
        onOurServices={() => scrollToSection('services')}
      />

      {/* Trust & statistical Section */}
      <Stats />

      {/* Detailed Atelier About Section */}
      <About />

      {/* Services Grid (8 Custom Cards) */}
      <Services />

      {/* Featured Production Masonry portfolio */}
      <FeaturedEvents onSelectProject={() => setIsQuoteOpen(true)} />

      {/* The timeline orchestration process */}
      <Process />

      {/* Luxury Testimonial Carousel */}
      <Testimonials />

      {/* Visual chronicles Gallery & Lightbox */}
      <Gallery />

      {/* Monochrome Corporate Client displays */}
      <Clients />

      {/* Editorial Magazine Journal columns */}
      <Blog />

      {/* Large Cinematic Contact Consultation CTA */}
      <ContactCTA onBookClick={() => setIsQuoteOpen(true)} />

      {/* Full Multi-column Footer & Dark Google Map */}
      <Footer scrollToSection={scrollToSection} />

      {/* Bouncing floating chat actions (WhatsApp & Instagram) */}
      <SocialFloatingButtons />

      {/* Inquiries Booking Modal form */}
      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />

    </div>
  );
}

export default App;
