import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { pageVariants, splitTextContainer, splitTextChild } from '../utils/animations';
import { ArrowDown } from 'lucide-react';

const Home: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  // Mouse tracking for "Flashlight" effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=150%", 
          scrub: 0.5,
          pin: true,
        }
      });

      // 1. Light expands to full screen (Mask Reveal)
      tl.to(videoRef.current, {
        maskImage: `radial-gradient(circle at 50% 50%, black 150%, transparent 200%)`, // Reveals full
        webkitMaskImage: `radial-gradient(circle at 50% 50%, black 150%, transparent 200%)`,
        ease: "power2.inOut", 
        duration: 2 
      }, 0);
      
      // 2. Text explodes/zooms towards user
      tl.to(textRef.current, {
        scale: 3,
        opacity: 0,
        filter: 'blur(20px)',
        duration: 2,
        ease: "power2.inOut"
      }, 0);

    });
    return () => ctx.revert();
  }, []);

  const titleText = "JACOBO".split("");

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" ref={containerRef}>
      
      {/* SECTION 1: INTERACTIVE FLASHLIGHT HERO */}
      <section ref={heroRef} className="h-screen w-full relative overflow-hidden bg-jacobo-canvas flex items-center justify-center cursor-none">
        
        {/* Background Video Layer */}
        {/* The dynamic mask follows the mouse initially, then expands on scroll via GSAP */}
        <div 
          ref={videoRef} 
          className="absolute inset-0 z-0 w-full h-full"
          style={{
             maskImage: `radial-gradient(circle 300px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, transparent 100%)`,
             WebkitMaskImage: `radial-gradient(circle 300px at ${mousePosition.x}px ${mousePosition.y}px, black 0%, transparent 100%)`,
             transition: 'mask-image 0.1s ease-out, -webkit-mask-image 0.1s ease-out' // Smooth lag
          }}
        >
           <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale brightness-75 scale-110"
            alt="Architectural Detail"
           />
        </div>

        {/* Dark Overlay (The "Void") */}
        <div className="absolute inset-0 bg-black/80 pointer-events-none z-[-1]"></div>

        {/* Foreground Content - The Blueprint */}
        <div ref={textRef} className="relative z-10 flex flex-col items-center pointer-events-none mix-blend-difference text-white">
          <motion.div 
            className="flex overflow-hidden"
            variants={splitTextContainer}
            initial="hidden"
            animate="visible"
          >
            {titleText.map((char, i) => (
              <motion.span 
                key={i} 
                variants={splitTextChild}
                className="text-[18vw] md:text-[22vw] leading-none font-display font-black tracking-tighter text-transparent select-none"
                style={{ WebkitTextStroke: '2px white' }}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: '100%' }}
            transition={{ delay: 1.5, duration: 1.5, ease: "circOut" }}
            className="mt-8 flex items-center justify-center gap-4 w-full max-w-md"
          >
            <div className="h-[1px] flex-1 bg-white/50"></div>
            <p className="font-mono text-white text-xs tracking-[0.4em] uppercase whitespace-nowrap">ESTRUCTURA DIGITAL</p>
            <div className="h-[1px] flex-1 bg-white/50"></div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-6 text-white/50 animate-pulse font-mono text-xs hidden md:block z-20">
          EXPLORA LA OSCURIDAD<br/>DESLIZA PARA ENTRAR
        </div>
      </section>

      {/* SECTION 2: THE MANIFESTO (Español) */}
      <section className="bg-jacobo-white text-jacobo-canvas py-32 px-6 md:px-24 min-h-[80vh] flex items-center">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-l border-jacobo-slate/20 pl-6 md:pl-12">
            <div className="md:col-span-12">
              <span className="inline-block px-4 py-2 border border-jacobo-canvas rounded-full font-mono text-xs uppercase mb-8 tracking-widest">
                Filosofía .01
              </span>
            </div>
            <div className="md:col-span-10">
              <h2 className="text-4xl md:text-7xl font-display font-bold leading-[0.9] tracking-tight mb-12 uppercase">
                No construimos muros.<br/> 
                Curamos la <span className="text-jacobo-amber italic font-light font-serif lowercase">luz</span> y la <span className="text-stroke-active text-transparent italic font-light font-serif lowercase">sombra</span>.
              </h2>
              <p className="text-lg md:text-2xl font-light leading-relaxed max-w-3xl opacity-80 text-justify">
                En un mundo saturado de ruido, nosotros diseñamos el silencio. Nuestras estructuras no son simples espacios habitables; son organismos vivos de hormigón y cristal diseñados para evolucionar, respirar y envejecer con dignidad junto a sus habitantes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED PROJECT */}
      <section className="h-[120vh] relative bg-jacobo-canvas text-white flex items-center overflow-hidden">
         {/* Decorative big number */}
         <div className="absolute top-12 right-6 md:right-24 z-20 mix-blend-overlay opacity-20">
           <h3 className="text-[20vh] font-display font-black text-stroke">01</h3>
         </div>
         
         <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            
            {/* Image Block */}
            <div className="relative group perspective-1000">
               <div className="overflow-hidden w-full h-[60vh] relative z-10">
                 <img 
                    src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop" 
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-[0.16,1,0.3,1] group-hover:scale-110 grayscale group-hover:grayscale-0"
                    alt="Proyecto Destacado"
                 />
               </div>
               {/* Offset Border */}
               <div className="absolute top-6 left-6 w-full h-full border border-jacobo-amber/30 z-0 group-hover:top-3 group-hover:left-3 transition-all duration-700"></div>
            </div>

            {/* Text Block */}
            <div className="flex flex-col justify-center">
               <div className="flex items-center gap-4 mb-4">
                 <div className="w-8 h-[1px] bg-jacobo-amber"></div>
                 <span className="font-mono text-jacobo-amber text-xs uppercase tracking-widest">Proyecto Destacado</span>
               </div>
               
               <h2 className="text-6xl md:text-8xl font-display font-black mb-8 leading-[0.85] uppercase">
                 Torre <br/><span className="text-transparent text-stroke-active hover:text-jacobo-amber transition-colors duration-500">Omega</span>
               </h2>
               
               <div className="space-y-6 font-mono text-sm border-l border-jacobo-slate/30 pl-6 text-jacobo-slate mt-8">
                 <p><span className="text-white">UBICACIÓN:</span> MADRID, ES</p>
                 <p><span className="text-white">ÁREA:</span> 12,500 M²</p>
                 <p><span className="text-white">ESTADO:</span> FINALIZADO 2024</p>
               </div>
               
               <button className="mt-16 self-start group flex items-center gap-4 px-8 py-4 bg-transparent border border-white/20 hover:bg-white hover:text-jacobo-canvas transition-all duration-500">
                 <span className="font-mono text-xs uppercase tracking-widest">Ver Estudio de Caso</span>
                 <ArrowDown className="group-hover:-rotate-90 transition-transform duration-500" size={16} />
               </button>
            </div>
         </div>
      </section>
    </motion.div>
  );
};

export default Home;