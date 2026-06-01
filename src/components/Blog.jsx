import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Blog = () => {
  const articles = [
    {
      id: 1,
      category: 'Design Philosophy',
      date: 'May 28, 2026',
      title: 'The Art of Light: Choreographing Shadow and Glow in Historic Palaces',
      desc: 'An in-depth investigation into managing delicate historic architecture, balancing centuries-old fresco preservation with next-generation architectural LED set layouts.',
      image: '/hero_banquet.png',
      featured: true,
    },
    {
      id: 2,
      category: 'Culinary Curation',
      date: 'May 14, 2026',
      title: 'Bespoke Gastronomy: Designing Menus as Sensory Extensions of Scenery',
      desc: 'How Michelin-caliber pairings translate spatial colors and textures into unforgettable interactive culinary courses.',
      image: '/luxury_party.png',
      featured: false,
    },
    {
      id: 3,
      category: 'Destination Insights',
      date: 'April 30, 2026',
      title: 'Lake Como vs. French Riviera: Vetting Elite European Estates',
      desc: 'A logistical comparison detailing transport grids, micro-climates, and regional vendor capability matrices across luxury seaside locations.',
      image: '/destination_wedding.png',
      featured: false,
    },
  ];

  const featuredArticle = articles.find(a => a.featured);
  const secondaryArticles = articles.filter(a => !a.featured);

  return (
    <section
      id="blog"
      className="bg-[#050505] py-24 lg:py-36 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#C89B5A]" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C89B5A] font-semibold">
                Journal
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white leading-none tracking-tight">
              Editorial <br />
              <span className="font-accent italic text-[#C89B5A]">Chronicles</span>
            </h2>
          </div>
          <p className="text-[#B5B5B5] font-light max-w-[400px] text-sm md:text-base leading-relaxed md:mb-2">
            Insights on planning logistics, sensory designs, and high-end event curation from our creative directors.
          </p>
        </div>

        {/* Magazine-Style Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Side: Large Featured Article */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col text-left group cursor-pointer"
          >
            {/* Featured Image Frame */}
            <div className="w-full aspect-[16/10] border border-[rgba(255,255,255,0.06)] p-3 bg-[#0B0B0B] overflow-hidden mb-6 relative">
              <div className="w-full h-full overflow-hidden relative">
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover scale-102 group-hover:scale-106 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-[#050505]/40" />
              </div>
            </div>

            {/* Featured Meta Details */}
            <div className="flex items-center gap-3 mb-3 text-xs">
              <span className="text-[#C89B5A] uppercase tracking-[0.2em] font-semibold">
                {featuredArticle.category}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[rgba(255,255,255,0.2)]" />
              <span className="text-[#B5B5B5] tracking-[0.1em] uppercase">
                {featuredArticle.date}
              </span>
            </div>

            {/* Featured Title */}
            <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl text-white font-light leading-snug mb-4 group-hover:text-[#C89B5A] transition-colors duration-300">
              {featuredArticle.title}
            </h3>

            {/* Featured Description */}
            <p className="text-sm text-[#B5B5B5] font-light leading-relaxed mb-6 max-w-[620px]">
              {featuredArticle.desc}
            </p>

            {/* Read Article Button (fully rounded) */}
            <div>
              <button className="px-6 py-3 border border-[#C89B5A] text-xs uppercase tracking-[0.2em] font-semibold text-white rounded-full group-hover:bg-[#C89B5A] group-hover:text-black flex items-center gap-2 transition-all duration-300">
                Read Memoir <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Right Side: Stacked Vertical Secondary Articles */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            {secondaryArticles.map((article, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                key={article.id}
                className="group cursor-pointer flex flex-col md:flex-row gap-6 border-b border-[rgba(255,255,255,0.06)] pb-8 last:border-b-0 last:pb-0 text-left"
              >
                
                {/* Secondary Image Frame */}
                <div className="w-full md:w-[150px] aspect-[4/3] border border-[rgba(255,255,255,0.06)] p-1.5 bg-[#0B0B0B] shrink-0 overflow-hidden relative">
                  <div className="w-full h-full overflow-hidden relative">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover scale-102 group-hover:scale-106 transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>

                {/* Secondary Content Details */}
                <div className="flex flex-col justify-between py-1">
                  <div>
                    {/* Secondary Meta */}
                    <div className="flex items-center gap-3 mb-2 text-[10px]">
                      <span className="text-[#C89B5A] uppercase tracking-[0.2em] font-semibold">
                        {article.category}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-[rgba(255,255,255,0.15)]" />
                      <span className="text-[#B5B5B5] tracking-[0.1em] uppercase">
                        {article.date}
                      </span>
                    </div>

                    {/* Secondary Title */}
                    <h4 className="font-serif text-lg text-white font-medium mb-2 group-hover:text-[#C89B5A] transition-colors duration-300 leading-snug">
                      {article.title}
                    </h4>

                    {/* Secondary Short Description */}
                    <p className="text-xs text-[#B5B5B5] font-light leading-relaxed line-clamp-2">
                      {article.desc}
                    </p>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Blog;
