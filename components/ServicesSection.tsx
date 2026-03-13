
import React from 'react';
import { 
  Baby, 
  Activity, 
  Stethoscope, 
  Layers, 
  Crown, 
  Pocket, 
  Syringe, 
  Sparkles, 
  Zap, 
  Anchor, 
  Maximize, 
  UserRound 
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const services = [
  { name: 'Odontopediatría', icon: Baby },
  { name: 'Rehabilitación Oral', icon: Activity },
  { name: 'Cirugías', icon: Stethoscope },
  { name: 'Periodoncia', icon: Layers },
  { name: 'Coronas Estéticas', icon: Crown },
  { name: 'Prótesis Dental', icon: Pocket },
  { name: 'Endodoncia', icon: Syringe },
  { name: 'Carillas Estéticas', icon: Sparkles },
  { name: 'Blanqueamiento Láser', icon: Zap },
  { name: 'Implantes Estéticos', icon: Anchor },
  { name: 'Ortodoncia Acelerada', icon: Maximize },
  { name: 'DTM', icon: UserRound },
];

const ServicesSection: React.FC = () => {
  const revealRef = useReveal();

  return (
    <section ref={revealRef} className="py-24 bg-[#f8fbff]">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Side: Image */}
          <div className="w-full lg:w-[40%] reveal-left">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800" 
                alt="Atención Médica Dental" 
                className="w-full h-auto object-cover aspect-[3/4] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a3a]/20 to-transparent"></div>
            </div>
          </div>

          {/* Right Side: Header and Grid */}
          <div className="w-full lg:w-[60%] flex flex-col">
            <div className="mb-12 reveal">
              <h4 className="text-[#00B5B5] font-bold text-xs tracking-[0.3em] uppercase mb-4">
                NUESTROS SERVICIOS
              </h4>
              <h2 className="text-3xl md:text-5xl font-black text-[#1a1a3a] leading-tight max-w-xl">
                Disfruta de una excelente atención Médica Dental.
              </h2>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {services.map((service, index) => (
                <div 
                  key={index}
                  style={{ transitionDelay: `${index * 50}ms` }}
                  className="reveal bg-white p-6 rounded-xl shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] flex flex-col items-center text-center group hover:shadow-xl hover-lift transition-all duration-300 border border-transparent hover:border-[#00B5B5]/10"
                >
                  <div className="mb-4 text-[#00B5B5] group-hover:scale-110 transition-transform">
                    <service.icon size={44} strokeWidth={1} />
                  </div>
                  <span className="text-[#1a1a3a] font-bold text-[11px] md:text-[13px] leading-tight">
                    {service.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
