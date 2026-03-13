
import React from 'react';
import { Users, Award, Star, HeartPulse } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const stats = [
  { label: 'Atenciones Realizadas', value: '1000 +', icon: Users },
  { label: 'Años de Experiencia', value: '11 +', icon: Award },
  { label: 'Clientes Felices', value: '1000 +', icon: Star },
];

const steps = [
  {
    number: '01',
    title: 'Cita',
    description: 'Empieza separando tu cita con tiempo para una atención personalizada.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400',
  },
  {
    number: '02',
    title: 'Consulta',
    description: 'Realiza tu consulta con los expertos y resuelve todas tus dudas.',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400',
  },
  {
    number: '03',
    title: 'Atención',
    description: 'Médicos certificados garantizan tu bienestar en todo momento.',
    image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=400',
  },
  {
    number: '04',
    title: 'Resultados',
    description: 'Tratamientos satisfactorios que devuelven el brillo a tu sonrisa.',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400',
  },
];

const ProcessSection: React.FC = () => {
  const revealRef = useReveal();

  return (
    <section ref={revealRef} className="w-full flex flex-col">
      {/* Stats Banner */}
      <div className="relative w-full py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0 reveal-zoom">
          <img 
            src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1200" 
            alt="Fondo Dental"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a3a]/95 to-[#00B5B5]/90 mix-blend-multiply"></div>
        </div>

        <div className="container mx-auto px-6 md:px-20 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            {stats.map((stat, idx) => (
              <div key={idx} className={`reveal delay-${(idx + 1) * 100} flex items-center gap-6 justify-center md:justify-start`}>
                <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors">
                  <stat.icon className="text-white w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl md:text-5xl font-black text-white leading-none mb-2">
                    {stat.value}
                  </span>
                  <span className="text-[10px] md:text-xs font-bold text-white/70 uppercase tracking-[0.2em]">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Simple Process Flow */}
      <div className="py-24 bg-white relative">
        <div className="container mx-auto px-6 md:px-20">
          {/* Header */}
          <div className="text-center mb-20 reveal">
            <h4 className="text-[#00B5B5] font-black text-[10px] md:text-xs tracking-[0.4em] uppercase mb-4">
              PROCESO SIMPLE
            </h4>
            <h2 className="text-3xl md:text-5xl font-black text-[#1a1a3a] mb-6 tracking-tighter">
              Calidad de Inicio a Fin
            </h2>
            <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-loose font-medium">
              Nuestra experiencia, calidad y tecnología, nos permiten realizar un tratamiento completo paso a paso dejando a nuestros clientes satisfechos con los resultados.
            </p>
          </div>

          {/* Steps Flow */}
          <div className="relative">
            <div className="absolute top-1/3 left-0 w-full h-[2px] hidden lg:block overflow-hidden pointer-events-none reveal">
              <div className="w-full h-full border-t-2 border-dashed border-gray-200"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 relative z-10">
              {steps.map((step, idx) => (
                <div key={idx} className={`reveal delay-${(idx + 1) * 100} flex flex-col items-center group`}>
                  <div className="relative mb-8">
                    <div className="w-48 h-48 md:w-56 md:h-56 rounded-full p-2 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 hover-lift transition-transform duration-500 overflow-hidden">
                      <div className="w-full h-full rounded-full overflow-hidden">
                        <img 
                          src={step.image} 
                          alt={step.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 bg-[#00B5B5] text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-black text-sm shadow-lg border-4 border-white animate-pulse">
                      {step.number}
                    </div>
                  </div>

                  <div className="text-center px-4">
                    <h3 className="text-xl font-black text-[#1a1a3a] mb-3 group-hover:text-[#00B5B5] transition-colors">{step.title}</h3>
                    <p className="text-[12px] md:text-[13px] text-gray-400 font-bold leading-relaxed uppercase tracking-wide">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="absolute right-[-20px] top-1/3 -translate-y-1/2 hidden lg:block reveal delay-500">
              <div className="bg-[#f0f9fa] p-4 rounded-full animate-bounce">
                <HeartPulse className="text-[#00B5B5] w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
