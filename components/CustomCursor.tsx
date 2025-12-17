import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [hoverState, setHoverState] = useState<'default' | 'pointer' | 'text' | 'magnetic'>('default');

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    
    if (!cursor || !follower) return;

    // Center cursor initially
    gsap.set([cursor, follower], { xPercent: -50, yPercent: -50 });

    const moveCursor = (e: MouseEvent) => {
      // Precise movement for dot
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0,
      });

      // Lazy/Heavy movement for follower
      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.8,
        ease: 'power3.out',
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (target.closest('a') || target.closest('button') || target.closest('[role="button"]')) {
        setHoverState('pointer');
      } else if (target.closest('p') || target.closest('h1') || target.closest('h2')) {
        setHoverState('text');
      } else if (target.closest('[data-magnetic]')) {
        setHoverState('magnetic');
      } else {
        setHoverState('default');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Dynamic classes based on state
  const getFollowerSize = () => {
    switch(hoverState) {
      case 'pointer': return 'w-20 h-20 bg-jacobo-amber/20 border-jacobo-amber';
      case 'text': return 'w-32 h-32 bg-white/10 mix-blend-difference';
      case 'magnetic': return 'w-12 h-12 bg-jacobo-amber';
      default: return 'w-8 h-8 border-jacobo-amber/30';
    }
  };

  return (
    <>
      {/* Primary Dot */}
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 bg-jacobo-amber rounded-full pointer-events-none z-[9999] mix-blend-difference"
      />
      
      {/* Dynamic Follower */}
      <div 
        ref={followerRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9998] rounded-full transition-all duration-500 ease-out flex items-center justify-center border ${getFollowerSize()}`}
      >
        {hoverState === 'pointer' && (
             <div className="w-1 h-1 bg-jacobo-amber rounded-full animate-ping" />
        )}
      </div>
    </>
  );
};

export default CustomCursor;