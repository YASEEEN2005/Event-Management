import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin, Send } from 'lucide-react';

const Footer = ({ scrollToSection }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#050505] border-t border-[rgba(255,255,255,0.06)] pt-24 pb-12 relative overflow-hidden"
    >
      {/* Background Graphic Watermark */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 text-[13vw] font-serif font-black text-[rgba(255,255,255,0.01)] pointer-events-none select-none select-none">
        EVENTORA
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          {/* Column 1: Monogram Logo & Newsletter */}
          <div className="lg:col-span-4 flex flex-col justify-between text-left">
            <div>
              {/* Brand Logo */}
              <div className="flex items-center gap-3 mb-6">
                <div className="relative w-10 h-10 border border-[#C89B5A]/40 flex items-center justify-center font-serif text-[#C89B5A] text-xl font-bold bg-[#0B0B0B] rounded-full">
                  <span className="relative z-10 translate-x-[-1px] translate-y-[-1px]">E</span>
                  <span className="absolute right-2.5 bottom-2 text-[10px] text-[#FFFFFF] opacity-80">V</span>
                </div>
                <div>
                  <span className="block font-serif text-lg font-bold uppercase tracking-[0.15em] text-white">
                    Eventora
                  </span>
                  <span className="block text-[8px] tracking-[0.3em] uppercase text-[#B5B5B5]">
                    Event Management
                  </span>
                </div>
              </div>
              
              <p className="text-xs text-[#B5B5B5] font-light leading-relaxed max-w-[320px] mb-8">
                Curating high-concept productions and luxury gatherings across the globe. From initial blueprint to final celebration, we orchestrate sheer awe.
              </p>
            </div>

            {/* Premium Newsletter Sign-up */}
            <div className="max-w-[340px]">
              <span className="block text-[10px] uppercase tracking-[0.25em] text-white font-semibold mb-3">
                Join the Atelier Gazette
              </span>
              <form onSubmit={handleSubscribe} className="relative flex items-center">
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0B0B0B] border border-[rgba(255,255,255,0.08)] hover:border-[#C89B5A]/40 focus:border-[#C89B5A] text-xs text-white px-5 py-3 rounded-full outline-none transition-colors pr-12 font-light"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 w-9 h-9 rounded-full bg-[#C89B5A] hover:bg-[#b5894b] text-black flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send size={12} />
                </button>
              </form>
              {subscribed && (
                <span className="block text-[10px] text-[#C89B5A] tracking-wider mt-2 animate-pulse">
                  Welcome to the inner circle.
                </span>
              )}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 text-left">
            <span className="block text-[10px] uppercase tracking-[0.25em] text-[#C89B5A] font-semibold mb-6">
              Company
            </span>
            <ul className="space-y-4 text-xs text-[#B5B5B5] font-light">
              <li>
                <button onClick={() => scrollToSection('hero')} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors cursor-pointer">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('events')} className="hover:text-white transition-colors cursor-pointer">
                  Featured Events
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('gallery')} className="hover:text-white transition-colors cursor-pointer">
                  Gallery
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('blog')} className="hover:text-white transition-colors cursor-pointer">
                  Atelier Journal
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Channels */}
          <div className="lg:col-span-3 text-left">
            <span className="block text-[10px] uppercase tracking-[0.25em] text-[#C89B5A] font-semibold mb-6">
              Contact Details
            </span>
            <ul className="space-y-5 text-xs text-[#B5B5B5] font-light">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-[#C89B5A] shrink-0 mt-0.5" />
                <span>
                  Via Serafino Balestra 12, <br />
                  Cernobbio, Lake Como, Italy
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-[#C89B5A] shrink-0" />
                <span>+39 (031) 500-900</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-[#C89B5A] shrink-0" />
                <span>concierge@eventora.com</span>
              </li>
            </ul>

            <div className="mt-8">
              <span className="block text-[10px] uppercase tracking-[0.25em] text-[#C89B5A] font-semibold mb-4">
                Global Ateliers
              </span>
              <span className="block text-[10px] text-[#B5B5B5] tracking-widest uppercase">
                Milan &bull; London &bull; New York
              </span>
            </div>
          </div>

          {/* Column 4: Premium Dark Embedded Google Map */}
          <div className="lg:col-span-3 text-left flex flex-col">
            <span className="block text-[10px] uppercase tracking-[0.25em] text-[#C89B5A] font-semibold mb-6">
              Atelier Location
            </span>
            <div className="relative w-full h-[180px] bg-[#0B0B0B] border border-[rgba(255,255,255,0.08)] overflow-hidden rounded-lg group">
              <iframe
                title="Atelier Lake Como Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2790.627725907481!2d9.071850111956108!3d45.83883397397754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!2f49.2!3m3!1m2!1s0x47869c3a3286dc51%3A0xe54d90df81e058aa!2sCernobbio%2C%20Como%2C%20Italy!5e0!3m2!1sen!2sus!4w1712345678901!5m2!1sen!2sus"
                className="w-full h-full border-none transition-all duration-500 ease-out"
                style={{
                  filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(90%) grayscale(100%) opacity(70%)',
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 border border-transparent group-hover:border-[#C89B5A]/30 transition-colors duration-500 pointer-events-none" />
            </div>
          </div>

        </div>

        {/* Bottom Horizontal Copyright Bar */}
        <div className="border-t border-[rgba(255,255,255,0.06)] pt-8 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <span className="text-[10px] text-[#B5B5B5] tracking-wider uppercase font-light">
            &copy; {new Date().getFullYear()} Eventora. All Masterpieces Reserved.
          </span>
          <div className="flex gap-8 text-[10px] text-[#B5B5B5] tracking-widest uppercase font-light">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
