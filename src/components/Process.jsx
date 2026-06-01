import React from 'react';
import { motion } from 'framer-motion';

const Process = () => {
  const steps = [
    {
      num: '01',
      title: 'Discovery & Consultation',
      subtitle: 'Understanding Your Vision',
      desc: 'We begin with an in-depth conversation to uncover your desires, brand narrative, aesthetic preferences, and fundamental objectives. This serves as the blueprint for our creative team.',
    },
    {
      num: '02',
      title: 'Strategic Planning',
      subtitle: 'Logistical Architecture',
      desc: 'Our logistics experts map out exact timelines, vendor vetting matrices, critical path schedules, financial modeling, and space allocation layouts to build a robust structural foundation.',
    },
    {
      num: '03',
      title: 'Bespoke Design & Curation',
      subtitle: 'Sensory Masterpiece',
      desc: 'This is where magic happens. We curate detailed sensory decks encompassing lighting concepts, scale renderings, table settings, acoustic architectures, floral palettes, and culinary menus.',
    },
    {
      num: '04',
      title: 'Flawless Execution',
      subtitle: 'Production & Choreography',
      desc: 'On-site, our senior producers choreograph every movement. We coordinate multiple build crews, stage rehearsals, technical integration cues, and immediate guest hospitality flows in complete sync.',
    },
    {
      num: '05',
      title: 'Unforgettable Celebration',
      subtitle: 'The Moment of Awe',
      desc: 'With all details operating in seamless harmony, you are fully present. You step back and immerse yourself in an impeccably executed environment, celebrating alongside your guests.',
    },
  ];

  return (
    <section
      id="process"
      className="bg-[#050505] py-24 lg:py-36 relative overflow-hidden"
    >
      {/* Editorial Title Overlay */}
      <div className="absolute right-[5%] top-[10%] text-[10vw] font-serif font-black text-[rgba(255,255,255,0.01)] pointer-events-none select-none">
        ATELIER
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20 md:mb-28">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#C89B5A]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C89B5A] font-semibold">
              Methodology
            </span>
            <span className="w-6 h-[1px] bg-[#C89B5A]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white leading-none tracking-tight">
            The Orchestration <br />
            <span className="font-accent italic text-[#C89B5A]">Process</span>
          </h2>
        </div>

        {/* Timeline Component Container */}
        <div className="relative max-w-[1000px] mx-auto">
          
          {/* Vertical Connecting Line */}
          <div className="absolute left-[30px] md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[1px] bg-[rgba(255,255,255,0.08)] z-0" />
          
          {/* Timeline Items */}
          <div className="space-y-16 md:space-y-24">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={step.num}
                  className={`relative flex flex-col md:flex-row items-start md:items-center justify-between z-10 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Outer Spacing Filler for Grid Alignment */}
                  <div className="hidden md:block w-[45%]" />

                  {/* Bullet Indicator Node */}
                  <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 w-[20px] h-[20px] rounded-full bg-[#050505] border-2 border-[#C89B5A] flex items-center justify-center z-10">
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  </div>

                  {/* Timeline Text Content Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full md:w-[45%] pl-[70px] md:pl-0 text-left"
                  >
                    {/* Item Numeral */}
                    <span className="block font-accent text-4xl italic text-[#C89B5A]/80 font-light mb-3">
                      {step.num}
                    </span>

                    {/* Step Title */}
                    <h3 className="font-serif text-xl md:text-2xl text-white font-medium mb-1">
                      {step.title}
                    </h3>
                    
                    {/* Step Subtitle */}
                    <span className="block text-[10px] uppercase tracking-[0.25em] text-[#C89B5A] font-semibold mb-4">
                      {step.subtitle}
                    </span>

                    {/* Description */}
                    <p className="text-xs md:text-sm text-[#B5B5B5] font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Process;
