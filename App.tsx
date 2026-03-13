import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-teal-100 selection:text-teal-900 overflow-x-hidden">
      {/* Top Header */}
      <Navbar />

      <main className="flex-grow">
        {/* Section 1: Hero and InfoCards */}
        <section id="inicio">
          <Hero />
        </section>

        {/* Section 2: Quiénes Somos */}
        <section id="nosotros">
          <AboutSection />
        </section>

        {/* Section 3: Nuestros Servicios */}
        <section id="especialidades">
          <ServicesSection />
        </section>

        {/* Section 4: Stats & Simple Process Flow */}
        <section id="tratamientos">
          <ProcessSection />
        </section>

        {/* Final CTA / Transitional Section */}
        <section id="contactanos" className="py-32 bg-gray-50 flex flex-col items-center text-center px-6 relative overflow-hidden">
           <div className="max-w-4xl mx-auto relative z-10">
             <div className="w-16 h-[3px] bg-[#00B5B5] mx-auto mb-10"></div>
             <h2 className="text-4xl md:text-5xl font-black text-[#1a1a3a] mb-8 tracking-tighter">
               Tu Sonrisa Transformada
             </h2>
             <p className="text-gray-400 text-sm md:text-base leading-loose font-bold tracking-wide max-w-2xl mx-auto uppercase">
               En SonriSalud Clínica, combinamos la excelencia en odontología con tecnología de vanguardia para ofrecerte tratamientos que superan tus expectativas.
             </p>
           </div>
           {/* Abstract shape */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border-2 border-dashed border-gray-100 rounded-full -z-0 opacity-50"></div>
        </section>
      </main>

      {/* Modern Detailed Footer */}
      <Footer />

      {/* Floating Buttons */}
      <WhatsAppFloat />
    </div>
  );
};

export default App;
