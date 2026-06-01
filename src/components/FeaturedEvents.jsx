import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const FeaturedEvents = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Weddings', 'Corporate', 'Luxury Parties', 'Concerts', 'Destination Events'];

  const projects = [
    {
      id: 1,
      title: 'Grand Chandelier Wedding Soirée',
      category: 'Weddings',
      location: 'Château de Versailles, France',
      image: '/hero_banquet.png',
      span: 'lg:col-span-8 lg:row-span-2 h-[500px]',
    },
    {
      id: 2,
      title: 'Aura Tech Global Summit 2026',
      category: 'Corporate',
      location: 'The Glass Pavilion, Tokyo',
      image: '/corporate_gala.png',
      span: 'lg:col-span-4 lg:row-span-1 h-[240px]',
    },
    {
      id: 3,
      title: 'The Golden Hour Ceremony',
      category: 'Destination Events',
      location: 'Grand Villa Serbelloni, Lake Como',
      image: '/destination_wedding.png',
      span: 'lg:col-span-4 lg:row-span-1 h-[240px]',
    },
    {
      id: 4,
      title: 'Vanguard Fashion Launch Gala',
      category: 'Luxury Parties',
      location: 'The Royal Academy of Arts, London',
      image: '/luxury_party.png',
      span: 'lg:col-span-4 lg:row-span-1 h-[240px]',
    },
    {
      id: 5,
      title: 'Harmonics Symphony in the Park',
      category: 'Concerts',
      location: 'Central Park Amphitheater, NY',
      image: '/corporate_gala.png',
      span: 'lg:col-span-4 lg:row-span-2 h-[500px]',
    },
    {
      id: 6,
      title: 'Celestial Masquerade Soirée',
      category: 'Luxury Parties',
      location: 'Palazzo Labia, Venice',
      image: '/luxury_party.png',
      span: 'lg:col-span-4 lg:row-span-1 h-[240px]',
    },
  ];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section
      id="events"
      className="bg-[#0B0B0B] py-24 lg:py-36 relative overflow-hidden"
    >
      {/* Background Graphic Watermark */}
      <div className="absolute left-[-2%] bottom-[-5%] text-[15vw] font-serif font-black text-[rgba(255,255,255,0.01)] pointer-events-none select-none">
        PORTFOLIO
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 flex flex-col items-center">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[1px] bg-[#C89B5A]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C89B5A] font-semibold">
              Exhibits
            </span>
            <span className="w-6 h-[1px] bg-[#C89B5A]" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white leading-none tracking-tight mb-8">
            Featured <span className="font-accent italic text-[#C89B5A]">Productions</span>
          </h2>
          
          {/* Category Filter Pills (fully rounded buttons) */}
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-[800px] mt-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.15em] transition-all duration-300 border cursor-pointer ${
                  activeCategory === category
                    ? 'bg-[#C89B5A] border-[#C89B5A] text-black font-semibold'
                    : 'bg-transparent border-[rgba(255,255,255,0.08)] text-[#B5B5B5] hover:border-[#C89B5A]/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-Style Responsive Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-max"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                key={project.id}
                onClick={() => onSelectProject && onSelectProject(project)}
                className={`${project.span} group relative border border-[rgba(255,255,255,0.06)] overflow-hidden cursor-pointer bg-[#050505]`}
                data-cursor="view"
              >
                {/* Gold Inner Frame Accent */}
                <div className="absolute inset-3 border border-[#C89B5A]/0 group-hover:border-[#C89B5A]/25 transition-all duration-700 pointer-events-none z-25" />

                {/* Event Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center scale-102 group-hover:scale-106 transition-transform duration-700 ease-out z-0"
                />

                {/* Dark Editorial Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-[#050505]/20 opacity-70 group-hover:opacity-85 transition-opacity duration-500 z-10" />

                {/* Content Block */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 z-20">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    
                    {/* Category & Location */}
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[9px] uppercase tracking-[0.25em] text-[#C89B5A] font-semibold">
                        {project.category}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[rgba(255,255,255,0.2)]" />
                      <span className="text-[9px] uppercase tracking-[0.2em] text-[#B5B5B5]">
                        {project.location}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-xl md:text-2xl text-white font-light tracking-wide mb-4">
                      {project.title}
                    </h3>

                    {/* Action Reveal */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B5A]">
                      View Masterpiece <ArrowRight size={12} className="translate-y-[-0.5px]" />
                    </div>

                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default FeaturedEvents;
