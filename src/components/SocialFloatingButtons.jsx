import React from 'react';

const SocialFloatingButtons = () => {
  const whatsappNumber = "+18009005000"; // Placeholder premium contact
  const messageText = "Hello Eventora, I would like to inquire about booking an exclusive event.";
  
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText)}`;
  const instagramUrl = "https://instagram.com/eventora_luxury_events"; // Placeholder luxurious handle

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4 items-center">
      
      {/* Instagram Button */}
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer transform hover:scale-110 transition-all duration-300 relative group"
        style={{
          background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
        }}
        aria-label="Contact via Instagram"
      >
        <svg 
          className="w-5 h-5 group-hover:rotate-6 transition-transform" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
        
        {/* Hover Label */}
        <span className="absolute right-14 bg-[#0B0B0B] text-white text-[10px] uppercase tracking-wider font-semibold py-1.5 px-3 rounded border border-[rgba(255,255,255,0.08)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-xl">
          Follow @eventora
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer transform hover:scale-110 transition-all duration-300 relative group bg-[#25D366] hover:bg-[#20ba59] shadow-[0_4px_20px_rgba(37,211,102,0.3)] animate-bounce"
        style={{ animationDuration: '3s' }}
        aria-label="Chat via WhatsApp"
      >
        <svg 
          className="w-5 h-5 group-hover:scale-110 transition-transform" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
        
        {/* Hover Label */}
        <span className="absolute right-14 bg-[#0B0B0B] text-white text-[10px] uppercase tracking-wider font-semibold py-1.5 px-3 rounded border border-[rgba(255,255,255,0.08)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-xl">
          Chat Concierge
        </span>
      </a>

    </div>
  );
};

export default SocialFloatingButtons;
