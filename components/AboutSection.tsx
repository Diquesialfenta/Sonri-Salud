import React from 'react';
import { useReveal } from '../hooks/useReveal';

const AboutSection: React.FC = () => {
  const revealRef = useReveal();

  return (
    <section ref={revealRef} className="py-24 bg-white overflow-hidden relative">
      {/* Subtle background text for texture */}
      <div className="absolute top-10 right-0 text-[180px] font-black text-gray-50 select-none -z-10 leading-none opacity-40">
        SONRI
      </div>

      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Column: Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start relative z-10 reveal-left">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-[#00B5B5]"></span>
              <h4 className="text-[#00B5B5] font-black text-[10px] md:text-xs tracking-[0.4em] uppercase">
                QUIÉNES SOMOS
              </h4>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1a3a] mb-10 leading-[1.1] tracking-tighter">
              SonriSalud <br />
              <span className="text-[#00B5B5]">Clínica.</span>
            </h2>
            
            <div className="space-y-8 max-w-xl">
              <div className="relative pl-6 border-l-4 border-[#00B5B5]/20 reveal delay-100">
                <p className="text-[#1a1a3a] font-bold text-lg md:text-xl leading-relaxed">
                  Somos una institución comprometida con transformar sonrisas a través de odontología integral, combinando estética, tecnología avanzada y cuidado personalizado.
                </p>
              </div>
              
              <p className="text-gray-400 font-bold text-[13px] md:text-sm leading-loose tracking-wide uppercase reveal delay-200">
                EN SONRISALUD CLÍNICA, NUESTRO OBJETIVO ES PROPORCIONAR SOLUCIONES ODONTOLÓGICAS INTEGRALES QUE MEJOREN LA SALUD Y CONFIANZA DE NUESTROS PACIENTES.
              </p>
              
              <div className="flex items-center gap-4 py-4 reveal delay-300">
                <div className="w-12 h-12 rounded-full bg-[#f0f9fa] flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#00B5B5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-500 font-medium text-sm">Atención dental integral y personalizada.</p>
              </div>

              <div className="flex items-center gap-4 reveal delay-400">
                <div className="w-12 h-12 rounded-full bg-[#f0f9fa] flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#00B5B5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <p className="text-gray-500 font-medium text-sm">Tecnología de vanguardia en cada tratamiento.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Image with Decoration */}
          <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-end reveal-right">
            {/* Animated Dashed Accents */}
            <div className="absolute left-[-15%] top-1/2 -translate-y-1/2 w-[130%] aspect-square -z-0 pointer-events-none opacity-30 hidden md:block">
              <div className="absolute inset-0 border-[3px] border-dotted border-teal-100 rounded-full scale-[0.6] animate-[spin_20s_linear_infinite]"></div>
              <div className="absolute inset-0 border border-dashed border-gray-100 rounded-full scale-[0.85]"></div>
            </div>

            {/* Badge Icon */}
            <div className="absolute left-[-8%] top-1/2 -translate-y-1/2 z-30 bg-white p-6 rounded-full shadow-[0_20px_50px_rgba(0,181,181,0.15)] border border-teal-50 hidden md:flex items-center justify-center animate-bounce duration-[3000ms]">
              <svg viewBox="0 0 24 24" className="w-12 h-12 text-[#00B5B5]" fill="currentColor">
                <path d="M18.61,4.5C17.15,2.92,15.19,2,13.1,2H11.4C9.31,2,7.35,2.92,5.89,4.5C4.38,6.13,3.56,8.23,3.56,10.42c0,3.31,1.96,6.34,4.98,7.7l1.09,0.49c0.23,0.1,0.37,0.33,0.37,0.58V20.5c0,0.83,0.67,1.5,1.5,1.5s1.5-0.67,1.5-1.5v-1.31 c0-0.25,0.14-0.48,0.37-0.58l1.09-0.49c3.02-1.36,4.98-4.39,4.98-7.7C19.44,8.23,18.62,6.13,18.61,4.5z M12,14c-1.1,0-2-0.9-2-2 s0.9-2,2-2s2,0.9,2,2S13.1,14,12,14z" />
              </svg>
            </div>

            {/* Main Building Image */}
            <div className="relative z-10 w-full max-w-[580px] group">
              <div className="absolute inset-0 bg-[#00B5B5] translate-x-4 translate-y-4 -z-10 opacity-10 rounded-xl transition-transform group-hover:translate-x-6 group-hover:translate-y-6"></div>
              <div className="rounded-xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(26,26,58,0.2)] border-8 border-white reveal-zoom delay-150">
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000" 
                  alt="Clínica El Solar Fachada" 
                  className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
