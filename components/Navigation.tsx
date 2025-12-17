import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Smart Header Logic
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 100 && currentScrollY > lastScrollY) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const menuItems = [
    { path: '/', label: 'INICIO', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop' },
    { path: '/projects', label: 'PROYECTOS', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2301&auto=format&fit=crop' },
    { path: '/about', label: 'ESTUDIO', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop' },
    { path: '/legal', label: 'LEGAL', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop' },
  ];

  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  return (
    <>
      {/* Smart Header */}
      <header 
        className={`fixed top-0 w-full z-50 transition-transform duration-700 ease-[0.16,1,0.3,1] ${isHidden ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div className="flex justify-between items-center px-8 py-6 mix-blend-difference text-white">
          <Link to="/" className="text-2xl font-display font-black tracking-tighter z-50 hover:text-jacobo-amber transition-colors">
            GRUPO JACOBO
          </Link>

          <button 
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2 group cursor-none"
            data-hover-text="MENÚ"
          >
            <span className="hidden md:block font-mono text-xs tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">MENÚ</span>
            <div className="p-2 border border-white/20 rounded-full group-hover:bg-white/10 transition-colors">
              <Menu size={24} />
            </div>
          </button>
        </div>
      </header>

      {/* Massive Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} // Curtain Effect
            className="fixed inset-0 z-[60] bg-jacobo-canvas flex text-white overflow-hidden"
          >
            {/* Background Image Reveal */}
            <div className="absolute inset-0 z-0 opacity-40 pointer-events-none transition-all duration-700 ease-out scale-105">
               {hoveredImage && (
                 <motion.img 
                    key={hoveredImage}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    src={hoveredImage} 
                    alt="" 
                    className="w-full h-full object-cover grayscale opacity-50" 
                 />
               )}
               <div className="absolute inset-0 bg-gradient-to-t from-jacobo-canvas via-transparent to-transparent"></div>
            </div>

            <div className="relative z-10 w-full h-full flex flex-col justify-between p-8 md:p-24">
              <div className="flex justify-between items-start">
                <div className="text-jacobo-amber font-mono text-sm tracking-widest">NAVEGACIÓN_01</div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-4 hover:rotate-90 transition-transform duration-500 cursor-none"
                  data-hover-text="CERRAR"
                >
                  <X size={32} />
                </button>
              </div>

              <nav className="flex flex-col gap-2 md:gap-4">
                {menuItems.map((item, index) => (
                  <Link 
                    key={index}
                    to={item.path}
                    className="group relative flex items-center gap-4 md:gap-8 text-6xl md:text-9xl font-display font-black tracking-tighter overflow-hidden cursor-none"
                    onMouseEnter={() => setHoveredImage(item.image)}
                    onMouseLeave={() => setHoveredImage(null)}
                    onClick={() => setIsOpen(false)}
                    data-hover-text="IR"
                  >
                    <span className="text-sm font-mono text-jacobo-amber/50 absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      0{index + 1}
                    </span>
                    <span className="relative z-10 group-hover:translate-x-4 transition-transform duration-500 ease-[0.16,1,0.3,1] text-transparent group-hover:text-white transition-colors" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.5)' }}>
                      {item.label}
                    </span>
                    <span className="absolute left-0 z-10 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="flex justify-between items-end border-t border-white/10 pt-8">
                <div className="flex gap-4">
                  {['Instagram', 'LinkedIn', 'Behance'].map(social => (
                    <a key={social} href="#" className="text-xs md:text-sm uppercase tracking-widest hover:text-jacobo-amber transition-colors cursor-none">{social}</a>
                  ))}
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs text-white/50">EST. 1988</p>
                  <p className="font-mono text-xs text-white/50">CONSTRUYENDO EL FUTURO</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;