import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { pageVariants } from '../utils/animations';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Grid items revealing themselves
      gsap.utils.toArray('.grid-item').forEach((item: any, i) => {
        gsap.fromTo(item, 
          { opacity: 0, scale: 0.9, y: 50 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
            }
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="bg-white text-jacobo-blue min-h-screen pt-32 pb-24"
      ref={containerRef}
    >
      <div className="container mx-auto px-6">
        
        {/* Header - Brutalist */}
        <div className="border-b-4 border-jacobo-blue pb-12 mb-24">
           <h1 className="text-[12vw] leading-[0.8] font-display font-black tracking-tighter text-jacobo-blue uppercase">
             ESTUDIO<br/><span className="text-transparent" style={{ WebkitTextStroke: '2px #0a192f' }}>JACOBO</span>
           </h1>
           <div className="flex justify-end mt-6">
             <p className="max-w-md font-mono text-sm text-right uppercase">
               EST. 1988 — MADRID, ESPAÑA.<br/>
               REDEFINIENDO EL HORIZONTE A TRAVÉS DE MATEMÁTICAS RIGUROSAS Y ARTE.
             </p>
           </div>
        </div>

        {/* The Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-jacobo-blue/10 border border-jacobo-blue/10">
           
           {/* Cell 1 */}
           <div className="grid-item bg-white p-12 min-h-[400px] flex flex-col justify-between hover:bg-jacobo-amber hover:text-white transition-colors duration-500 group">
              <span className="font-mono text-xs border border-current rounded-full w-8 h-8 flex items-center justify-center">01</span>
              <div>
                <h3 className="text-3xl font-display font-bold mb-4">Precisión</h3>
                <p className="opacity-70 group-hover:opacity-100">Cada línea es calculada. No hay aleatoriedad en nuestros planos, solo vacíos intencionales.</p>
              </div>
           </div>

           {/* Cell 2 - Image */}
           <div className="grid-item bg-gray-100 aspect-square md:aspect-auto overflow-hidden relative">
              <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-110" alt="Oficina" />
           </div>

           {/* Cell 3 */}
           <div className="grid-item bg-white p-12 min-h-[400px] flex flex-col justify-between hover:bg-jacobo-blue hover:text-white transition-colors duration-500 group">
              <span className="font-mono text-xs border border-current rounded-full w-8 h-8 flex items-center justify-center">02</span>
              <div>
                <h3 className="text-3xl font-display font-bold mb-4">Materialidad</h3>
                <p className="opacity-70 group-hover:opacity-100">Hormigón, vidrio y acero. Respetamos la naturaleza cruda de los materiales, permitiendo que envejezcan con gracia.</p>
              </div>
           </div>

           {/* Cell 4 - Image */}
           <div className="grid-item bg-gray-100 aspect-square md:aspect-auto overflow-hidden relative md:col-span-2">
              <img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2301&auto=format&fit=crop" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" alt="Reunión" />
              <div className="absolute bottom-6 left-6 bg-white px-4 py-2 font-mono text-xs uppercase text-jacobo-blue tracking-widest">El Taller</div>
           </div>

           {/* Cell 5 */}
           <div className="grid-item bg-jacobo-blue text-white p-12 min-h-[400px] flex flex-col justify-between">
              <span className="font-mono text-xs border border-current rounded-full w-8 h-8 flex items-center justify-center text-jacobo-amber border-jacobo-amber">03</span>
              <div>
                <h3 className="text-3xl font-display font-bold mb-4 text-jacobo-amber">Sostenibilidad</h3>
                <p className="opacity-70">La arquitectura verde no es una característica; es el cimiento. La energía neta cero es nuestro estándar base.</p>
              </div>
           </div>

        </div>

        {/* Team List (Text based) */}
        <div className="mt-32">
            <h2 className="text-sm font-mono tracking-widest uppercase mb-12 border-b border-jacobo-blue pb-4">Arquitectos Principales</h2>
            {['Elena Jacobo', 'Marcos Torre', 'Sofia Valls', 'David Chen'].map((name, i) => (
                <div key={i} className="group flex items-baseline justify-between py-8 border-b border-jacobo-blue/20 hover:border-jacobo-amber transition-colors cursor-none">
                    <h3 className="text-4xl md:text-6xl font-display font-light text-gray-400 group-hover:text-jacobo-blue group-hover:translate-x-12 transition-all duration-500">{name}</h3>
                    <span className="font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity text-jacobo-amber uppercase">SOCIO // ARQUITECTO</span>
                </div>
            ))}
        </div>

      </div>
    </motion.div>
  );
};

export default About;