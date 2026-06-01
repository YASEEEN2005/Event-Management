import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
  const serviceList = [
    {
      id: '01',
      title: 'Wedding Planning',
      desc: 'Orchestrating bespoke matrimonial ceremonies and receptions, tailored down to the absolute finest details of luxury hospitality.',
      image: '/hero_banquet.png',
    },
    {
      id: '02',
      title: 'Corporate Events',
      desc: 'Designing high-concept executive retreats, gala dinners, annual conferences, and stakeholder summits with immaculate style.',
      image: '/corporate_gala.png',
    },
    {
      id: '03',
      title: 'Destination Weddings',
      desc: 'Seamless international planning in the world’s most sought-after domains—from Italian lake villas to exclusive French châteaux.',
      image: '/destination_wedding.png',
    },
    {
      id: '04',
      title: 'Product Launches',
      desc: 'Crafting high-impact sensory experiences that introduce luxury consumer products and technology innovations to the world.',
      image: '/corporate_gala.png',
    },
    {
      id: '05',
      title: 'Luxury Parties',
      desc: 'Curating exclusive milestones, high-society galas, private estate soirées, and elite seasonal celebrations under complete privacy.',
      image: '/luxury_party.png',
    },
    {
      id: '06',
      title: 'Stage & Production',
      desc: 'Uncompromising engineering, acoustics, architectural set design, spatial design, and grand scale projection mapping installations.',
      image: '/corporate_gala.png',
    },
    {
      id: '07',
      title: 'Celebrity Management',
      desc: 'Coordinating high-profile talent bookings, VIP security protocols, red carpets, rider execution, and luxury transport operations.',
      image: '/luxury_party.png',
    },
    {
      id: '08',
      title: 'Brand Activations',
      desc: 'Translating corporate identities into interactive experiential spaces, brand pop-ups, and highly shareable social environments.',
      image: '/corporate_gala.png',
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#050505] py-24 lg:py-36 relative overflow-hidden"
    >
      {/* Background glow spotlights */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#C89B5A]/2 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-[#C89B5A]/2 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-6 h-[1px] bg-[#C89B5A]" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C89B5A] font-semibold">
                Expertise
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white leading-none tracking-tight">
              Bespoke Event <br />
              <span className="font-accent italic text-[#C89B5A]">Capabilities</span>
            </h2>
          </div>
          <p className="text-[#B5B5B5] font-light max-w-[400px] text-sm md:text-base leading-relaxed md:mb-2">
            We operate across the luxury spectrum, providing full-service creative direction and logistical mastery for the world’s most elite gatherings.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceList.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-[360px] bg-[#0B0B0B] border border-[rgba(255,255,255,0.06)] hover:border-[#C89B5A]/40 p-8 flex flex-col justify-between overflow-hidden cursor-pointer transition-colors duration-500"
            >
              {/* Background Event Category Image (Revealed on Hover) */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-20 scale-110 group-hover:scale-100 transition-all duration-700 ease-out z-0 pointer-events-none"
                style={{ backgroundImage: `url(${service.image})` }}
              />

              {/* Gold Top Border Accent Line (grows on hover) */}
              <div className="absolute top-0 left-0 w-0 h-[1.5px] bg-[#C89B5A] group-hover:w-full transition-all duration-500 ease-out z-10" />

              {/* Card Header: Numeral & Arrow Icon */}
              <div className="flex justify-between items-start relative z-10">
                <span className="font-accent text-3xl italic text-[#C89B5A] font-light opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                  {service.id}
                </span>
                <div className="w-8 h-8 rounded-full border border-[rgba(255,255,255,0.1)] group-hover:border-[#C89B5A] flex items-center justify-center text-[#B5B5B5] group-hover:text-white group-hover:bg-[#C89B5A] transition-all duration-500 transform group-hover:rotate-45">
                  <ArrowUpRight size={14} />
                </div>
              </div>

              {/* Card Footer: Title & Description */}
              <div className="relative z-10 flex flex-col gap-3">
                <h3 className="font-serif text-xl font-medium text-white group-hover:text-[#C89B5A] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-xs text-[#B5B5B5] leading-relaxed font-light group-hover:text-white/90 transition-colors duration-300 line-clamp-3">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
