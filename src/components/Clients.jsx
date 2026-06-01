import React from 'react';
import { motion } from 'framer-motion';

const Clients = () => {
  const corporateClients = [
    { name: 'Vanguard', style: 'font-serif tracking-[0.2em] uppercase text-sm font-bold' },
    { name: 'Aurelia Int.', style: 'font-accent italic tracking-[0.1em] text-lg font-light' },
    { name: 'Sterling & Co.', style: 'font-serif tracking-[0.15em] uppercase text-xs font-semibold' },
    { name: 'Lumière Paris', style: 'font-sans tracking-[0.3em] uppercase text-[10px] font-bold' },
    { name: 'de Rossi Fine Art', style: 'font-serif italic tracking-[0.05em] text-sm' },
    { name: 'Aura Summit Group', style: 'font-sans tracking-[0.2em] uppercase text-[9px] font-semibold' },
  ];

  return (
    <section className="bg-[#0B0B0B] py-20 border-t border-[rgba(255,255,255,0.06)] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Short Editorial Eyebrow */}
        <span className="block text-center text-[9px] tracking-[0.3em] text-[#B5B5B5] uppercase mb-12">
          Collaborations with Elite Enterprises & Patrons
        </span>

        {/* Monochromatic Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12 items-center justify-center">
          {corporateClients.map((client, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 0.4, y: 0 }}
              whileHover={{ opacity: 1, scale: 1.05, color: '#C89B5A' }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="flex justify-center text-center text-white cursor-pointer select-none py-4 px-2 border border-transparent hover:border-[rgba(255,255,255,0.04)] hover:bg-[#050505] transition-all duration-300"
            >
              <span className={client.style}>
                {client.name}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Clients;
