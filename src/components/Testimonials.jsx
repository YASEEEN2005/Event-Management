import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      quote: "From our very first conversation, Aurelia and her team grasped the exact balance of heritage and edge we wanted. The Grand Chandelier Wedding was not just a party—it was an emotional architecture that our family and friends will speak of for generations.",
      author: "Charlotte & Maximillian de Rossi",
      role: "Luxury Patrons",
      event: "Versailles Soirée Bride & Groom",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
    },
    {
      quote: "The logistic execution of our Global Summit was nothing short of military grade. 100+ executive delegates, flawless tech integration, and a closing gala that perfectly encapsulated our next-generation brand. Absolute professionals.",
      author: "Vivienne Vance",
      role: "VP of Global Brand",
      event: "Aura Tech Summit Organizers",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200",
    },
    {
      quote: "A masterpiece of sensory design. The fashion launch set they constructed at the Royal Academy of Arts was breathtaking. They managed our strict press protocols, celebrity VIP layouts, and absolute discretion with effortless elegance.",
      author: "Charles Sterling",
      role: "Creative Director",
      event: "Vanguard Fashion Launch Gala",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    },
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section
      id="testimonials"
      className="bg-[#0B0B0B] py-24 lg:py-36 relative overflow-hidden"
    >
      {/* Background radial spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#C89B5A]/2 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Quote Icon Header */}
        <div className="flex justify-center mb-10">
          <div className="w-16 h-16 rounded-full border border-[#C89B5A]/20 flex items-center justify-center bg-[#050505]">
            <Quote size={24} className="text-[#C89B5A]" />
          </div>
        </div>

        {/* Carousel Content */}
        <div className="relative min-h-[380px] md:min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-center max-w-[850px] mx-auto"
            >
              {/* Review Quote Text */}
              <p className="font-serif text-xl md:text-3xl font-light text-white italic leading-relaxed tracking-wide mb-10">
                "{reviews[activeIndex].quote}"
              </p>

              {/* Reviewer Profile */}
              <div className="flex flex-col items-center justify-center gap-3">
                <img
                  src={reviews[activeIndex].image}
                  alt={reviews[activeIndex].author}
                  className="w-16 h-16 rounded-full object-cover border border-[#C89B5A]/40 p-0.5 bg-[#050505]"
                />
                <div>
                  <span className="block text-sm font-serif tracking-wider text-white font-semibold">
                    {reviews[activeIndex].author}
                  </span>
                  <span className="block text-[9px] tracking-[0.25em] text-[#C89B5A] uppercase mt-0.5">
                    {reviews[activeIndex].role} &bull; {reviews[activeIndex].event}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Manual Rounded Slider Controls */}
        <div className="flex justify-center items-center gap-6 mt-12">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-[rgba(255,255,255,0.08)] hover:border-[#C89B5A] flex items-center justify-center text-[#B5B5B5] hover:text-white transition-all duration-300 cursor-pointer bg-[#050505]"
          >
            <ArrowLeft size={16} />
          </button>
          
          {/* Progress Indicators */}
          <div className="flex gap-2">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx ? 'w-6 bg-[#C89B5A]' : 'w-1.5 bg-[rgba(255,255,255,0.15)]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-[rgba(255,255,255,0.08)] hover:border-[#C89B5A] flex items-center justify-center text-[#B5B5B5] hover:text-white transition-all duration-300 cursor-pointer bg-[#050505]"
          >
            <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
