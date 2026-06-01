import React from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

const ContactCTA = ({ onBookClick }) => {
  return (
    <section
      className="relative h-[65vh] w-full flex items-center justify-center overflow-hidden border-t border-[rgba(255,255,255,0.06)]"
    >
      {/* Background Cinematic Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 pointer-events-none scale-102"
        style={{ backgroundImage: "url('/hero_banquet.png')" }}
      />

      {/* Heavy Editorial Dark Vignette & Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/85 to-[#050505] z-10 pointer-events-none" />

      {/* Spotlight highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C89B5A]/5 rounded-full blur-[100px] z-15 pointer-events-none" />

      {/* CTA Content Block */}
      <div className="relative max-w-[900px] mx-auto px-6 text-center z-20">
        
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <span className="w-4 h-[1px] bg-[#C89B5A]" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C89B5A] font-semibold">
            Reserve Your Date
          </span>
          <span className="w-4 h-[1px] bg-[#C89B5A]" />
        </motion.div>

        {/* Massive Serif Title */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl md:text-6xl font-light text-white leading-tight mb-10 tracking-tight"
        >
          Let’s Create Something <br />
          <span className="font-accent italic text-[#C89B5A]">Unforgettable</span>
        </motion.h2>

        {/* Action Button (fully rounded-full) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            onClick={onBookClick}
            className="px-10 py-5 rounded-full bg-[#C89B5A] hover:bg-[#b5894b] text-black font-bold text-xs uppercase tracking-[0.25em] flex items-center justify-center gap-3 mx-auto transition-colors duration-300 group cursor-pointer shadow-[0_4px_30px_rgba(200,155,90,0.15)] hover:shadow-[0_4px_35px_rgba(200,155,90,0.3)]"
          >
            <Calendar size={14} className="group-hover:scale-110 transition-transform" />
            Book a Consultation
          </button>
        </motion.div>

      </div>
    </section>
  );
};

export default ContactCTA;
