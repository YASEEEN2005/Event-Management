import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = ({ onExploreEvents, onOurServices }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center bg-[#050505] pt-[90px] overflow-hidden"
    >
      {/* Cinematic Background Spotlights */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-[#C89B5A]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-[#C89B5A]/3 rounded-full blur-[150px] pointer-events-none" />

      {/* Split Layout Container */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 py-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Column: Copy & Call-To-Actions */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Eyebrow Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-[1px] bg-[#C89B5A]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#C89B5A] font-semibold">
              We Plan. You Celebrate.
            </span>
          </motion.div>

          {/* Massive Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-7xl font-light text-white leading-[1.1] tracking-tight mb-8"
          >
            Extraordinary Events. <br />
            <span className="block mt-2">
              Impeccably <span className="font-accent italic text-[#C89B5A]">Crafted.</span>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[#B5B5B5] text-base md:text-lg max-w-[540px] font-sans leading-relaxed font-light mb-10"
          >
            From intimate celebrations to grand-scale productions, we create unforgettable experiences that leave lasting impressions.
          </motion.p>

          {/* Interactive Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-5 mb-14"
          >
            <button
              onClick={onExploreEvents}
              className="px-8 py-4 bg-[#C89B5A] hover:bg-[#b5894b] text-black font-semibold text-xs uppercase tracking-[0.2em] flex items-center gap-3 rounded-full transition-colors duration-300 group cursor-pointer"
            >
              Explore Events 
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
            </button>
            <button
              onClick={onOurServices}
              className="px-8 py-4 border border-[rgba(255,255,255,0.15)] hover:border-[#C89B5A] text-white hover:text-[#C89B5A] font-semibold text-xs uppercase tracking-[0.2em] rounded-full transition-all duration-300 cursor-pointer"
            >
              Our Services
            </button>
          </motion.div>

          {/* Premium Wreath Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 border-t border-[rgba(255,255,255,0.06)] pt-8 max-w-[450px]"
          >
            <svg
              className="w-12 h-12 text-[#C89B5A]"
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {/* Detailed Laurel Wreath Wcup Emblem */}
              <path d="M12 36C8 32 6 26 6 20C6 11 12 8 12 8" strokeLinecap="round" />
              <path d="M36 36C40 32 42 26 42 20C42 11 36 8 36 8" strokeLinecap="round" />
              <path d="M10 12C8 14 8 18 10 20" strokeLinecap="round" />
              <path d="M38 12C40 14 40 18 38 20" strokeLinecap="round" />
              <path d="M24 10V28" strokeLinecap="round" />
              <path d="M19 28H29" strokeLinecap="round" />
              <path d="M18 14H30V24C30 26.5 27.5 28 24 28C20.5 28 18 26.5 18 24V14Z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M14 38L24 33L34 38" strokeLinecap="round" />
            </svg>
            <div>
              <span className="block text-[10px] tracking-[0.25em] text-[#B5B5B5] uppercase mb-1">
                Award Winning
              </span>
              <span className="block text-xs font-serif tracking-[0.1em] text-white uppercase font-semibold">
                Event Management Company
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: High-End Cinematic Image */}
        <div className="lg:col-span-5 relative w-full h-[55vh] lg:h-[75vh] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full h-full border border-[rgba(255,255,255,0.08)] overflow-hidden group"
          >
            {/* The Cinematic Banquet Image */}
            <img
              src="/hero_banquet.png"
              alt="Luxury wedding reception setup with crystal chandeliers and candle lit ambient tables"
              className="w-full h-full object-cover object-center scale-102 group-hover:scale-105 transition-transform duration-10000 ease-linear"
            />
            {/* Dark Editorial Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40 opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent opacity-90 lg:opacity-40" />

            {/* Micro branding graphic overlay on image */}
            <div className="absolute right-6 bottom-6 flex flex-col items-end text-right border-r border-[#C89B5A] pr-3 py-1 bg-[#050505]/40 backdrop-blur-xs">
              <span className="font-serif text-[10px] font-bold text-white tracking-[0.2em] uppercase">
                Elevate
              </span>
              <span className="text-[6px] text-[#B5B5B5] tracking-[0.3em] uppercase">
                Experiences
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator with dynamic visual cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 select-none">
        <span className="text-[9px] tracking-[0.3em] text-[#B5B5B5] uppercase">
          Scroll to Discover
        </span>
        <div className="scroll-indicator" />
      </div>
    </section>
  );
};

export default Hero;
