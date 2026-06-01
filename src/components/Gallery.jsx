import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryItems = [
    {
      id: 0,
      title: 'Bespoke Floral Table Settings',
      caption: 'Crystal vases, custom taper candles, and white tea roses.',
      image: '/hero_banquet.png',
      aspect: 'aspect-[3/4]',
    },
    {
      id: 1,
      title: 'Grand Chandelier Ballroom',
      caption: 'The warm golden ambient glow of custom stage projection mapping.',
      image: '/luxury_party.png',
      aspect: 'aspect-square',
    },
    {
      id: 2,
      title: 'Sunset Villa Ceremony Arch',
      caption: 'Laurel foliage framing a panoramic vista of Lake Como.',
      image: '/destination_wedding.png',
      aspect: 'aspect-[4/3]',
    },
    {
      id: 3,
      title: 'Sleek Stage Acoustic Architecture',
      caption: 'Gold backlighting casting elegant silhouettes on a geometric set.',
      image: '/corporate_gala.png',
      aspect: 'aspect-square',
    },
    {
      id: 4,
      title: 'Sophisticated Reception Lounge',
      caption: 'Deep black marble coffee tables displaying premium crystal drinkware.',
      image: '/luxury_party.png',
      aspect: 'aspect-[16/10]',
    },
    {
      id: 5,
      title: 'Exotic Floral Runway Entryway',
      caption: 'A sensory walkthrough tunnel styled with orchids and white jasmine.',
      image: '/destination_wedding.png',
      aspect: 'aspect-[3/4]',
    },
  ];

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  };

  return (
    <section
      id="gallery"
      className="bg-[#050505] py-24 lg:py-36 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#C89B5A]" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C89B5A] font-semibold">
                Visuals
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white leading-none tracking-tight">
              Aesthetic <br />
              <span className="font-accent italic text-[#C89B5A]">Chronicles</span>
            </h2>
          </div>
          <p className="text-[#B5B5B5] font-light max-w-[400px] text-sm md:text-base leading-relaxed md:mb-2">
            Explore a collection of frames showcasing details from our luxury design catalogue.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              key={item.id}
              onClick={() => handleOpenLightbox(idx)}
              className={`w-full inline-block group relative border border-[rgba(255,255,255,0.06)] overflow-hidden cursor-pointer bg-[#0B0B0B] ${item.aspect}`}
              data-cursor="view"
            >
              {/* Image Frame Accent */}
              <div className="absolute inset-3 border border-[#C89B5A]/0 group-hover:border-[#C89B5A]/25 transition-all duration-700 pointer-events-none z-20" />

              {/* Gallery Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover scale-102 group-hover:scale-105 transition-transform duration-700 ease-out z-0"
              />

              {/* Hover Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-500 z-10" />

              {/* Title & Caption (Visible on Hover) */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-[8px] uppercase tracking-[0.25em] text-[#C89B5A] font-semibold mb-1">
                  Click to Expand
                </span>
                <h3 className="font-serif text-lg text-white mb-2 font-medium">
                  {item.title}
                </h3>
                <p className="text-[10px] text-[#B5B5B5] leading-relaxed font-light">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Full-screen Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 bg-[#050505]/98 z-50 flex items-center justify-center p-6 md:p-12 cursor-default"
          >
            {/* Close Button (fully rounded) */}
            <button
              onClick={handleCloseLightbox}
              className="absolute top-6 right-6 w-12 h-12 rounded-full border border-[rgba(255,255,255,0.1)] hover:border-[#C89B5A] flex items-center justify-center text-[#B5B5B5] hover:text-white transition-all duration-300 cursor-pointer bg-[#0B0B0B]"
              aria-label="Close lightbox"
            >
              <X size={20} />
            </button>

            {/* Left Nav Button */}
            <button
              onClick={handlePrev}
              className="absolute left-6 w-12 h-12 rounded-full border border-[rgba(255,255,255,0.1)] hover:border-[#C89B5A] flex items-center justify-center text-[#B5B5B5] hover:text-white transition-all duration-300 cursor-pointer bg-[#0B0B0B]"
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Lightbox Center Content */}
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="relative max-w-[1000px] w-full max-h-[80vh] flex flex-col items-center justify-center"
            >
              <motion.img
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                src={galleryItems[lightboxIndex].image}
                alt={galleryItems[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain border border-[rgba(255,255,255,0.06)]"
              />

              {/* Title & Caption details */}
              <div className="text-center mt-6">
                <h3 className="font-serif text-xl md:text-2xl text-white mb-2 font-medium">
                  {galleryItems[lightboxIndex].title}
                </h3>
                <p className="text-xs md:text-sm text-[#B5B5B5] font-light max-w-[600px] mx-auto leading-relaxed">
                  {galleryItems[lightboxIndex].caption}
                </p>
              </div>
            </div>

            {/* Right Nav Button */}
            <button
              onClick={handleNext}
              className="absolute right-6 w-12 h-12 rounded-full border border-[rgba(255,255,255,0.1)] hover:border-[#C89B5A] flex items-center justify-center text-[#B5B5B5] hover:text-white transition-all duration-300 cursor-pointer bg-[#0B0B0B]"
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
