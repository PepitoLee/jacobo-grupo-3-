import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { pageVariants } from '../utils/animations';
import { ChevronDown, Shield, FileText, Lock } from 'lucide-react';

const Legal: React.FC = () => {
  const [openSection, setOpenSection] = useState<number | null>(null);

  const sections = [
    { id: 1, title: 'TÉRMINOS DE SERVICIO', icon: <FileText />, content: 'El acceso a las estructuras digitales proporcionadas por Grupo Jacobo implica la aceptación de nuestra filosofía arquitectónica. Todo el contenido es propiedad intelectual.' },
    { id: 2, title: 'POLÍTICA DE PRIVACIDAD', icon: <Lock />, content: 'Los datos se tratan como un componente estructural: necesarios, protegidos e invisibles a simple vista. Nos adherimos al RGPD y a las normas internacionales.' },
    { id: 3, title: 'TRANSPARENCIA', icon: <Shield />, content: 'Nuestros planos están abiertos para inspección por los organismos reguladores autorizados. Todos los permisos para los proyectos mostrados están validados.' },
  ];

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="bg-white min-h-screen pt-32 px-6"
    >
      <div className="max-w-4xl mx-auto">
        <div className="border-b border-gray-200 pb-12 mb-12">
            <h1 className="text-5xl font-display font-black text-jacobo-slate uppercase">BÓVEDA DE CONFIANZA</h1>
            <p className="font-mono text-gray-400 mt-4 uppercase">MARCO LEGAL Y CUMPLIMIENTO</p>
        </div>

        <div className="space-y-4">
            {sections.map((section) => (
                <div key={section.id} className="border border-gray-100 hover:border-jacobo-amber/30 transition-colors duration-500 overflow-hidden bg-gray-50">
                    <button 
                        onClick={() => setOpenSection(openSection === section.id ? null : section.id)}
                        className="w-full flex items-center justify-between p-8 text-left group"
                        data-hover-text="LEER"
                    >
                        <div className="flex items-center gap-6">
                            <span className={`text-jacobo-blue transition-colors duration-300 ${openSection === section.id ? 'text-jacobo-amber' : ''}`}>
                                {section.icon}
                            </span>
                            <span className="font-display font-bold text-xl tracking-wide text-jacobo-slate">{section.title}</span>
                        </div>
                        <ChevronDown className={`transition-transform duration-500 ${openSection === section.id ? 'rotate-180 text-jacobo-amber' : 'text-gray-300'}`} />
                    </button>

                    <AnimatePresence>
                        {openSection === section.id && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <div className="p-8 pt-0 text-gray-600 font-mono leading-relaxed border-t border-gray-100 mt-2">
                                    <div className="w-full h-[1px] bg-gradient-to-r from-jacobo-amber to-transparent mb-6"></div>
                                    {section.content}
                                    <div className="mt-8">
                                        <button className="text-xs uppercase tracking-widest border-b border-jacobo-blue pb-1 hover:text-jacobo-amber hover:border-jacobo-amber transition-colors">Descargar PDF</button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            ))}
        </div>
        
        <div className="mt-24 text-center">
            <Shield className="mx-auto text-gray-200 w-24 h-24 mb-4" />
            <p className="font-mono text-xs text-gray-400 uppercase">ASEGURADO POR GRUPO JACOBO</p>
        </div>
      </div>
    </motion.div>
  );
};

export default Legal;