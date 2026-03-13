import React from 'react';
import { Phone, ShieldCheck, Clock } from 'lucide-react';
import { SCHEDULE, WSP_LINK } from '../constants';

const InfoCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 w-full shadow-2xl">
      {/* Card 1: Contact */}
      <div className="bg-[#00B5B5] p-10 lg:p-16 text-white flex flex-col items-start gap-3 h-full group hover:bg-[#00C2CB] transition-colors duration-500 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-white/5 rounded-full -mr-10 -mb-10"></div>
        <div className="mb-6 bg-white/10 p-4 rounded-full group-hover:scale-110 transition-transform duration-500 relative z-10">
          <Phone size={36} strokeWidth={1} />
        </div>
        <h3 className="text-xl md:text-2xl font-black tracking-tight mb-2 relative z-10">Contáctanos</h3>
        <div className="absolute top-20 left-0 w-1 h-12 bg-gradient-to-b from-white/40 to-transparent"></div>
        <p className="text-[11px] font-bold uppercase tracking-[0.1em] opacity-80 leading-loose mb-8 max-w-[260px] relative z-10">
          Te atenderemos con la calidad, rapidez y la eficiencia que nos caracteriza.
        </p>
        <a
          href={WSP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-white/60 px-8 py-3 text-[9px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-[#00B5B5] transition-all hover:border-white relative z-10 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
        >
          CONTACTAR
        </a>
      </div>

      {/* Card 2: Appointments */}
      <div className="bg-[#00A4AC] p-10 lg:p-16 text-white flex flex-col items-start gap-3 h-full group hover:bg-[#00B1B9] transition-colors duration-500 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-white/5 rounded-full -mr-10 -mb-10"></div>
        <div className="mb-6 bg-white/10 p-4 rounded-full group-hover:scale-110 transition-transform duration-500 relative z-10">
          <ShieldCheck size={36} strokeWidth={1} />
        </div>
        <h3 className="text-xl md:text-2xl font-black tracking-tight mb-2 relative z-10">Separa tu Cita</h3>
        <div className="absolute top-20 left-0 w-1 h-12 bg-gradient-to-b from-white/40 to-transparent"></div>
        <p className="text-[11px] font-bold uppercase tracking-[0.1em] opacity-80 leading-loose mb-8 max-w-[260px] relative z-10">
          Sistema de citas médicas en línea disponible 24/7, reserva tu cita con tiempo.
        </p>
        <a
          href={WSP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-white/60 px-8 py-3 text-[9px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-[#00A4AC] transition-all hover:border-white relative z-10 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
        >
          SEPARAR CITA
        </a>
      </div>

      {/* Card 3: Opening Hours */}
      <div className="bg-[#00939A] p-10 lg:p-16 text-white flex flex-col items-start gap-3 h-full group hover:bg-[#009FA6] transition-colors duration-500 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-white/5 rounded-full -mr-10 -mb-10"></div>
        <div className="mb-6 bg-white/10 p-4 rounded-full group-hover:scale-110 transition-transform duration-500 relative z-10">
          <Clock size={36} strokeWidth={1} />
        </div>
        <h3 className="text-xl md:text-2xl font-black tracking-tight mb-6 relative z-10">Horario de Apertura</h3>
        <div className="absolute top-20 left-0 w-1 h-12 bg-gradient-to-b from-white/40 to-transparent"></div>
        <div className="w-full space-y-4 relative z-10">
          {SCHEDULE.map((item) => (
            <div key={item.day} className="flex justify-between items-center text-[10px] font-black border-b border-white/5 pb-3 group/row">
              <span className="opacity-60 uppercase tracking-[0.2em] group-hover/row:opacity-100 transition-opacity">{item.day}</span>
              <span className="tracking-widest">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfoCards;
