import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#0B0B0B] py-24 lg:py-36 relative overflow-hidden"
    >
      {/* Background Graphic elements */}
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-[#C89B5A]/3 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute left-10 top-1/2 w-48 h-[1px] bg-[rgba(255,255,255,0.04)] rotate-90 hidden xl:block" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading and Brand Narrative */}
          <div className="lg:col-span-6 text-left flex flex-col justify-center">
            
            {/* Section Tag */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#C89B5A]" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C89B5A] font-semibold">
                Our Atelier
              </span>
            </div>

            {/* Editorial Heading */}
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white leading-[1.1] tracking-tight mb-8">
              Crafting Experiences <br />
              <span className="font-accent italic text-[#C89B5A]">Beyond Expectations</span>
            </h2>

            {/* High-End Quote Callout */}
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg md:text-xl font-accent italic text-white/95 border-l border-[#C89B5A]/40 pl-6 py-1 mb-8 max-w-[500px]"
            >
              "We believe that a truly extraordinary event is a masterpiece of precision, planning, and poetry. Every detail must tell a story of effortless sophistication."
            </motion.p>

            {/* Narrative text paragraphs */}
            <div className="space-y-6 text-[#B5B5B5] font-sans text-sm md:text-base font-light leading-relaxed max-w-[520px]">
              <p>
                Founded on the principles of immaculate design and high-end hospitality, Eventora is a global events firm catering to clients who demand nothing short of perfection. We specialize in curating bespoke settings, seamless itineraries, and moments of sheer awe.
              </p>
              <p>
                From private estate weddings under European skies to sleek product rollouts for pioneering enterprises, we blend fine artistry with structural execution to craft experiences that linger in memory long after the music fades.
              </p>
            </div>

            {/* Signature Block */}
            <div className="mt-10 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-[#C89B5A]/30 flex items-center justify-center font-serif text-[10px] text-[#C89B5A]">
                EO
              </div>
              <div>
                <span className="block text-xs font-serif tracking-[0.1em] text-white uppercase font-bold">
                  Aurelia Montgomery
                </span>
                <span className="block text-[8px] tracking-[0.25em] text-[#B5B5B5] uppercase">
                  Founder & Creative Director
                </span>
              </div>
            </div>

          </div>

          {/* Right Column: Parallax Image Frame */}
          <div className="lg:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full aspect-[4/5] border border-[rgba(255,255,255,0.06)] p-3 md:p-4 bg-[#050505] overflow-hidden"
            >
              {/* Outer border framing */}
              <div className="absolute inset-4 border border-[#C89B5A]/20 pointer-events-none z-10" />

              {/* Image Container with zoom parallax on scroll */}
              <div className="w-full h-full overflow-hidden relative">
                <img
                  src="/destination_wedding.png"
                  alt="Luxury sunset wedding ceremony overlooking the sea"
                  className="w-full h-full object-cover scale-102 hover:scale-106 transition-transform duration-1000 ease-out"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 to-transparent" />
                
                {/* Floating caption details */}
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end z-20">
                  <div>
                    <span className="block text-[8px] tracking-[0.3em] text-[#C89B5A] uppercase mb-1">
                      Featured destination
                    </span>
                    <span className="block text-xs font-serif tracking-wider text-white uppercase font-semibold">
                      Villa d'Este, Lake Como
                    </span>
                  </div>
                  <span className="text-[10px] font-accent italic text-[#C89B5A] bg-[#050505]/60 px-3 py-1">
                    Est. 2012
                  </span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
