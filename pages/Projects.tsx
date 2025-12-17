import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { pageVariants } from '../utils/animations';
import { Project } from '../types';
import { ArrowRight } from 'lucide-react';

const projects: Project[] = [
  { id: 1, title: "OMEGA", category: "RESIDENCIAL", year: "2023", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop" },
  { id: 2, title: "HORIZONTE", category: "PRIVADO", year: "2022", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2300&auto=format&fit=crop" },
  { id: 3, title: "APEX", category: "COMERCIAL", year: "2021", image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2300&auto=format&fit=crop" },
  { id: 4, title: "SILENCIO", category: "CULTURAL", year: "2024", image: "https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?q=80&w=2264&auto=format&fit=crop" },
  { id: 5, title: "VACÍO", category: "CONCEPTO", year: "2025", image: "https://images.unsplash.com/photo-1505577058444-a3dab90d4253?q=80&w=2400&auto=format&fit=crop" },
];

const Projects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track || !containerRef.current) return;
      
      const scrollWidth = track.scrollWidth - window.innerWidth;
      
      gsap.to(track, {
        x: -scrollWidth,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: `+=${scrollWidth + 1000}`,
        }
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
      className="bg-jacobo-canvas text-jacobo-white"
    >
      {/* Horizontal Scroll Section */}
      <div ref={containerRef} className="h-screen w-full relative overflow-hidden flex items-center">
        
        {/* Intro Text (Absolute) */}
        <div className="absolute top-8 left-8 md:top-12 md:left-12 z-20 mix-blend-difference">
           <h1 className="text-sm font-mono tracking-widest text-jacobo-amber mb-2">ARCHIVO_2020-2025</h1>
           <p className="font-display font-bold text-2xl">OBRAS SELECCIONADAS</p>
        </div>

        {/* The Track */}
        <div ref={trackRef} className="flex gap-24 px-[15vw] items-center h-full pt-12">
          
          {/* Intro Card */}
          <div className="shrink-0 w-[30vw] md:w-[20vw] pr-12">
             <h2 className="text-5xl md:text-7xl font-display font-black leading-tight text-stroke-active">
               LA<br/>GALERÍA
             </h2>
             <p className="mt-8 font-mono text-sm text-gray-400 text-justify">
               Desliza para explorar nuestros momentos definitorios en la historia arquitectónica. Cada proyecto representa un desafío específico a la gravedad y a la convención.
             </p>
             <div className="mt-8 flex items-center gap-2 text-jacobo-amber animate-pulse">
               <ArrowRight /> <span className="font-mono text-xs">DESLIZA</span>
             </div>
          </div>

          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="shrink-0 relative group w-[70vw] md:w-[45vw] aspect-[4/5] md:aspect-[3/4] flex flex-col"
            >
               {/* Number */}
               <div className="absolute -top-12 left-0 text-[10vw] font-display font-black text-jacobo-white/5 z-0 select-none transition-transform duration-700 group-hover:-translate-y-4">
                 0{index + 1}
               </div>

               {/* Image Container */}
               <div className="relative w-full h-full overflow-hidden bg-gray-900 border-l border-white/10">
                  <div className="absolute inset-0 bg-jacobo-amber/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[0.16,1,0.3,1] group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  
                  {/* Hover Details */}
                  <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20">
                    <div className="flex justify-between items-end">
                       <button className="px-6 py-3 border border-jacobo-amber text-jacobo-amber font-mono text-xs hover:bg-jacobo-amber hover:text-black transition-colors uppercase">
                         Explorar Plano
                       </button>
                    </div>
                  </div>
               </div>

               {/* Title Below */}
               <div className="mt-6 flex justify-between items-start border-t border-jacobo-white/10 pt-4 group-hover:border-jacobo-amber/50 transition-colors duration-500">
                  <div>
                    <h3 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tight">{project.title}</h3>
                    <p className="text-jacobo-slate font-mono text-xs mt-1">{project.category}</p>
                  </div>
                  <span className="font-mono text-sm text-jacobo-amber">{project.year}</span>
               </div>
            </div>
          ))}

          {/* Outro Card */}
          <div className="shrink-0 w-[40vw] h-full flex items-center justify-center border-l border-jacobo-white/10 ml-12">
             <div className="text-center">
               <p className="font-display font-bold text-4xl mb-6">¿EL PRÓXIMO HITO?</p>
               <a href="#" className="text-7xl md:text-[9rem] font-black font-display text-transparent text-stroke hover:text-jacobo-amber transition-colors duration-500 leading-none">
                 TUYO
               </a>
             </div>
          </div>
          
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;