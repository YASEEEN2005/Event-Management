import React from 'react';
import { motion } from 'framer-motion';

const Stats = () => {
  const statistics = [
    { value: '500+', label: 'Successful Events', subtitle: 'Bespoke productions' },
    { value: '15+', label: 'Years Experience', subtitle: 'In luxury hospitality' },
    { value: '100+', label: 'Corporate Clients', subtitle: 'Global blue-chip brands' },
    { value: '98%', label: 'Client Satisfaction', subtitle: 'Unrivaled Net Promoter Score' },
  ];

  return (
    <section className="bg-[#050505] py-20 border-y border-[rgba(255,255,255,0.06)] relative overflow-hidden">
      {/* Editorial Watermark */}
      <div className="absolute right-0 bottom-0 text-[12vw] font-serif font-black text-[rgba(255,255,255,0.01)] pointer-events-none select-none select-none">
        TRUST
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 md:gap-x-12">
          {statistics.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col items-center lg:items-start text-center lg:text-left ${
                idx !== 3 ? 'lg:border-r lg:border-[rgba(255,255,255,0.08)] lg:pr-8' : ''
              }`}
            >
              {/* Stat Value */}
              <span className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#C89B5A] tracking-tight mb-2">
                {stat.value}
              </span>
              {/* Stat Title */}
              <span className="text-xs uppercase tracking-[0.2em] font-medium text-white mb-1">
                {stat.label}
              </span>
              {/* Subtext */}
              <span className="text-[10px] tracking-[0.1em] text-[#B5B5B5] uppercase font-light">
                {stat.subtitle}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
