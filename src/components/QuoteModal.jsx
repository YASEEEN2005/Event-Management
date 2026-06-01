import React, { useState } from 'react';
import { X, Calendar, User, Mail, Phone, Users, MapPin, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const QuoteModal = ({ isOpen, onClose }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    guests: '',
    date: '',
    notes: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate luxury API booking response
    setFormSubmitted(true);
  };

  const handleReset = () => {
    setFormSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventType: 'Wedding',
      guests: '',
      date: '',
      notes: '',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-[#050505]/95 z-50 flex items-center justify-center p-4 md:p-6"
        >
          {/* Form Card Overlay */}
          <motion.div
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[650px] bg-[#0B0B0B] border border-[rgba(255,255,255,0.08)] p-6 md:p-10 rounded-2xl relative shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            {/* Gold Frame Highlight */}
            <div className="absolute inset-2 border border-[#C89B5A]/10 rounded-xl pointer-events-none" />

            {/* Close Button (fully rounded) */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[rgba(255,255,255,0.08)] hover:border-[#C89B5A] flex items-center justify-center text-[#B5B5B5] hover:text-white transition-all duration-300 cursor-pointer bg-[#050505]"
              aria-label="Close form"
            >
              <X size={16} />
            </button>

            {!formSubmitted ? (
              // Booking Form Content
              <form onSubmit={handleSubmit} className="text-left relative z-10">
                <div className="text-center mb-8">
                  <span className="block text-[9px] tracking-[0.3em] text-[#C89B5A] uppercase font-semibold mb-2">
                    Private Request
                  </span>
                  <h3 className="font-serif text-2xl md:text-3xl text-white font-light tracking-wide">
                    Book a Consultation
                  </h3>
                  <p className="text-[10px] text-[#B5B5B5] tracking-widest uppercase mt-2">
                    Aurelia Atelier &bull; Bespoke Curation
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                  
                  {/* Name field */}
                  <div className="relative">
                    <label className="block text-[8px] uppercase tracking-[0.2em] text-[#B5B5B5] mb-2 pl-1 font-semibold">
                      Full Name
                    </label>
                    <div className="relative">
                      <User size={12} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B5B5B5]" />
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Aurelia Montgomery"
                        className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] focus:border-[#C89B5A] text-xs text-white pl-10 pr-4 py-3 rounded-full outline-none font-light transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="relative">
                    <label className="block text-[8px] uppercase tracking-[0.2em] text-[#B5B5B5] mb-2 pl-1 font-semibold">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail size={12} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B5B5B5]" />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="aurelia@example.com"
                        className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] focus:border-[#C89B5A] text-xs text-white pl-10 pr-4 py-3 rounded-full outline-none font-light transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone field */}
                  <div className="relative">
                    <label className="block text-[8px] uppercase tracking-[0.2em] text-[#B5B5B5] mb-2 pl-1 font-semibold">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone size={12} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B5B5B5]" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (800) 900-5000"
                        className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] focus:border-[#C89B5A] text-xs text-white pl-10 pr-4 py-3 rounded-full outline-none font-light transition-colors"
                      />
                    </div>
                  </div>

                  {/* Event Type dropdown */}
                  <div className="relative">
                    <label className="block text-[8px] uppercase tracking-[0.2em] text-[#B5B5B5] mb-2 pl-1 font-semibold">
                      Event Category
                    </label>
                    <div className="relative">
                      <Award size={12} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B5B5B5]" />
                      <select
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleInputChange}
                        className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] focus:border-[#C89B5A] text-xs text-white pl-10 pr-4 py-3 rounded-full outline-none font-light transition-colors appearance-none cursor-pointer"
                      >
                        <option value="Wedding">Luxury Wedding</option>
                        <option value="Corporate">Corporate Gala/Summit</option>
                        <option value="Private Soiree">Private Estate Soirée</option>
                        <option value="Product Launch">Product Rollout</option>
                        <option value="Concert">Art Production</option>
                      </select>
                    </div>
                  </div>

                  {/* Guest count */}
                  <div className="relative">
                    <label className="block text-[8px] uppercase tracking-[0.2em] text-[#B5B5B5] mb-2 pl-1 font-semibold">
                      Guest Count
                    </label>
                    <div className="relative">
                      <Users size={12} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B5B5B5]" />
                      <input
                        type="number"
                        name="guests"
                        required
                        value={formData.guests}
                        onChange={handleInputChange}
                        placeholder="150"
                        className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] focus:border-[#C89B5A] text-xs text-white pl-10 pr-4 py-3 rounded-full outline-none font-light transition-colors"
                      />
                    </div>
                  </div>

                  {/* Date selection */}
                  <div className="relative">
                    <label className="block text-[8px] uppercase tracking-[0.2em] text-[#B5B5B5] mb-2 pl-1 font-semibold">
                      Anticipated Date
                    </label>
                    <div className="relative">
                      <Calendar size={12} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B5B5B5]" />
                      <input
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] focus:border-[#C89B5A] text-xs text-white pl-10 pr-4 py-3 rounded-full outline-none font-light transition-colors cursor-pointer"
                      />
                    </div>
                  </div>

                </div>

                {/* Additional info */}
                <div className="relative mb-8">
                  <label className="block text-[8px] uppercase tracking-[0.2em] text-[#B5B5B5] mb-2 pl-1 font-semibold">
                    Atelier Notes & Desires
                  </label>
                  <textarea
                    name="notes"
                    rows="3"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Tell us about the atmosphere, location ideas, or sensory aspirations..."
                    className="w-full bg-[#050505] border border-[rgba(255,255,255,0.08)] focus:border-[#C89B5A] text-xs text-white p-5 rounded-2xl outline-none font-light transition-colors resize-none"
                  />
                </div>

                {/* Submit button (fully rounded) */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#C89B5A] hover:bg-[#b5894b] text-black font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer text-center"
                >
                  Submit Inquiry
                </button>
              </form>
            ) : (
              // Form Submitted Success Screen
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 relative z-10 flex flex-col items-center justify-center"
              >
                {/* Wreath trophy icon */}
                <svg
                  className="w-20 h-20 text-[#C89B5A] mb-6 animate-pulse"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path d="M12 36C8 32 6 26 6 20C6 11 12 8 12 8" />
                  <path d="M36 36C40 32 42 26 42 20C42 11 36 8 36 8" />
                  <path d="M24 10V28" />
                  <path d="M19 28H29" />
                  <path d="M18 14H30V24C30 26.5 27.5 28 24 28C20.5 28 18 26.5 18 24V14Z" strokeLinejoin="round" />
                </svg>

                <h3 className="font-serif text-2xl md:text-3xl text-white font-light tracking-wide mb-4">
                  Inquiry Received
                </h3>
                
                <p className="text-xs text-[#B5B5B5] leading-relaxed max-w-[420px] font-light mb-8">
                  Thank you for contacting Eventora. A senior creative producer will review your details and contact you via your secure channel within 24 hours.
                </p>

                <button
                  onClick={handleReset}
                  className="px-8 py-3 rounded-full border border-[#C89B5A] text-xs uppercase tracking-[0.2em] font-semibold text-white hover:bg-[#C89B5A] hover:text-black transition-all duration-300 cursor-pointer"
                >
                  Return to Atelier
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuoteModal;
