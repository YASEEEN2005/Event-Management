import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [cursorType, setCursorType] = useState('default'); // 'default' | 'hover' | 'view'
  const [hidden, setHidden] = useState(true);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    // Check if device is touch or mobile
    const checkMobile = () => {
      setIsMobile(
        window.innerWidth < 1024 || 
        navigator.maxTouchPoints > 0 || 
        'ontouchstart' in window
      );
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    if (isMobile) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setHidden(false);
    };

    const handleMouseLeave = () => {
      setHidden(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Listen to hover elements
    const handleMouseOver = (e) => {
      const target = e.target;
      
      // Check if target or parent has custom cursor attributes
      const isClickable = target.closest('a, button, select, input[type="submit"], [role="button"]');
      const isViewable = target.closest('[data-cursor="view"]');

      if (isViewable) {
        setCursorType('view');
      } else if (isClickable) {
        setCursorType('hover');
      } else {
        setCursorType('default');
      }
    };

    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isMobile]);

  // Handle trailing ring motion with physics-based delay
  useEffect(() => {
    if (isMobile || hidden) return;

    let animationFrameId;
    
    const updateTrail = () => {
      setTrail((prevTrail) => {
        const dx = position.x - prevTrail.x;
        const dy = position.y - prevTrail.y;
        // Adjust speed coefficient for trail lag effect
        return {
          x: prevTrail.x + dx * 0.15,
          y: prevTrail.y + dy * 0.15,
        };
      });
      animationFrameId = requestAnimationFrame(updateTrail);
    };

    animationFrameId = requestAnimationFrame(updateTrail);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [position, isMobile, hidden]);

  if (isMobile || hidden) return null;

  return (
    <>
      {/* Core Dot */}
      <div
        className="custom-cursor hidden lg:block"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          opacity: hidden ? 0 : 1,
          transform: `translate(-50%, -50%) scale(${
            cursorType === 'hover' ? 1.5 : cursorType === 'view' ? 0 : 1
          })`,
          backgroundColor: cursorType === 'hover' ? '#FFFFFF' : '#C89B5A',
        }}
      />
      
      {/* Outer Ring */}
      <div
        className="custom-cursor-ring hidden lg:block flex items-center justify-center text-center overflow-hidden"
        style={{
          left: `${trail.x}px`,
          top: `${trail.y}px`,
          opacity: hidden ? 0 : 1,
          width: cursorType === 'view' ? '80px' : cursorType === 'hover' ? '50px' : '36px',
          height: cursorType === 'view' ? '80px' : cursorType === 'hover' ? '50px' : '36px',
          borderColor: cursorType === 'view' ? '#C89B5A' : cursorType === 'hover' ? '#C89B5A' : 'rgba(255, 255, 255, 0.3)',
          backgroundColor: cursorType === 'view' ? 'rgba(200, 155, 90, 0.95)' : 'transparent',
          transform: 'translate(-50%, -50%)',
          transition: 'width 0.25s cubic-bezier(0.25, 1, 0.5, 1), height 0.25s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.25s, border-color 0.25s',
        }}
      >
        {cursorType === 'view' && (
          <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-[#050505] uppercase select-none animate-pulse">
            View
          </span>
        )}
      </div>
    </>
  );
};

export default CustomCursor;
