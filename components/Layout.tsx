import React, { useEffect } from 'react';
import Navigation from './Navigation';
import CustomCursor from './CustomCursor';
import Lenis from 'lenis';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    // Lenis: configured for a "Heavier" luxurious scroll feel
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="bg-jacobo-canvas min-h-screen relative overflow-hidden">
      <CustomCursor />
      <Navigation />
      
      {/* Global Noise Overlay */}
      <div className="fixed inset-0 z-[90] pointer-events-none opacity-[0.07] bg-noise"></div>
      
      {/* Architectural Grid Lines - Fixed background */}
      <div className="fixed inset-0 z-[-1] pointer-events-none opacity-10 flex justify-between px-6 md:px-24">
        <div className="w-[1px] h-full bg-jacobo-slate/30"></div>
        <div className="w-[1px] h-full bg-jacobo-slate/30 hidden md:block"></div>
        <div className="w-[1px] h-full bg-jacobo-slate/30 hidden md:block"></div>
        <div className="w-[1px] h-full bg-jacobo-slate/30"></div>
      </div>

      <main className="relative z-10">
        {children}
      </main>

      {/* Page Transition Overlay (Shutter Effect) */}
      <motion.div
        className="fixed inset-0 z-[100] bg-jacobo-blue pointer-events-none"
        initial={{ scaleY: 1, originY: 0 }}
        animate={{ scaleY: 0, originY: 0 }}
        exit={{ scaleY: 1, originY: 1 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      />
    </div>
  );
};

export default Layout;