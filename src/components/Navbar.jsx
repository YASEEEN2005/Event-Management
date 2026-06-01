import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ onQuoteClick, activeSection, scrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Monitor scroll to add blur effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Events', id: 'events' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Blog', id: 'blog' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <>
      <header
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 flex items-center ${
          isScrolled
            ? 'top-4 w-[92%] max-w-[1200px] h-[70px] bg-[#0B0B0B]/90 backdrop-blur-md border border-[rgba(255,255,255,0.08)] rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.6)] px-8'
            : 'top-0 w-full h-[90px] bg-transparent border-b border-transparent px-6 md:px-12'
        }`}
      >
        <div className="w-full h-full flex items-center justify-between">
          
          {/* Logo with overlapping luxury Monogram "EV" */}
          <button 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center gap-3 cursor-pointer group text-left"
          >
            <div className="relative w-10 h-10 border border-[#C89B5A]/40 flex items-center justify-center font-serif text-[#C89B5A] text-xl font-bold bg-[#0B0B0B] rounded-full group-hover:border-[#C89B5A] transition-colors duration-300">
              <span className="relative z-10 translate-x-[-1px] translate-y-[-1px]">E</span>
              <span className="absolute right-2.5 bottom-2 text-[10px] text-[#FFFFFF] opacity-80 group-hover:text-[#C89B5A] transition-colors">V</span>
            </div>
            <div>
              <span className="block font-serif text-base md:text-lg font-bold uppercase tracking-[0.15em] text-white group-hover:text-[#C89B5A] transition-colors duration-300">
                Eventora
              </span>
              <span className="block text-[8px] tracking-[0.3em] uppercase text-[#B5B5B5]">
                Event Management
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative py-1.5 text-xs uppercase tracking-[0.15em] transition-colors duration-300 hover:text-white cursor-pointer ${
                  activeSection === link.id ? 'text-[#C89B5A]' : 'text-[#B5B5B5]'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C89B5A]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Action Button - Get a Quote */}
          <div className="hidden lg:block">
            <button
              onClick={onQuoteClick}
              className="relative px-6 py-2.5 border border-[#C89B5A] text-xs uppercase tracking-[0.2em] font-medium text-white hover:text-black overflow-hidden rounded-full group transition-colors duration-300 cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get a Quote <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="absolute inset-0 bg-[#C89B5A] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0 rounded-full" />
            </button>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#C89B5A] transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-[#050505] z-40 lg:hidden flex flex-col justify-between pt-[120px] pb-10 px-8"
          >
            {/* Background luxury monogram watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.01] pointer-events-none select-none">
              <span className="font-serif text-[40vw] font-bold">EV</span>
            </div>

            <nav className="flex flex-col gap-6 relative z-10">
              {navLinks.map((link, idx) => (
                <motion.button
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                  key={link.id}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    scrollToSection(link.id);
                  }}
                  className={`text-left text-3xl font-serif tracking-wider ${
                    activeSection === link.id ? 'text-[#C89B5A] italic' : 'text-white'
                  }`}
                >
                  {link.name}
                </motion.button>
              ))}
            </nav>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="flex flex-col gap-6 relative z-10"
            >
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onQuoteClick();
                }}
                className="w-full py-4 bg-[#C89B5A] text-black text-center text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#C89B5A]/90 transition-colors"
              >
                Get a Quote
              </button>
              <div className="text-center text-xs text-[#B5B5B5] tracking-widest uppercase">
                info@eventora.com &bull; +1 (800) 900-5000
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
