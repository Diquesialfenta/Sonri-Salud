import React from 'react';
import { Search } from 'lucide-react';
import { NAV_ITEMS, WSP_LINK } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="w-full bg-white py-4 px-6 md:px-12 lg:px-20 flex items-center justify-between sticky top-0 z-50 border-b border-gray-50">
      {/* Logo Group */}
      <div className="flex items-center gap-3">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F30dfc82eebb84074a60066132a95bc1c%2F0bf6d91a80394dd880930cfaaa55b9f3?format=webp&width=800&height=1200"
          alt="Sonri Salud Logo"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex flex-col leading-none">
          <span className="text-2xl font-black text-[#1a1a3a] tracking-tighter">
            SonriSalud
          </span>
          <span className="text-[10px] font-bold text-[#00B5B5] tracking-[0.15em] uppercase mt-1">
            CLÍNICA
          </span>
        </div>
      </div>

      {/* Nav Actions */}
      <div className="hidden lg:flex items-center gap-8">
        <div className="flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-[13px] font-bold transition-colors ${item.label === 'Inicio' ? 'text-[#00B5B5]' : 'text-gray-500 hover:text-[#00B5B5]'}`}
            >
              {item.label}
            </a>
          ))}
          <button className="text-gray-400 hover:text-[#00B5B5] transition-colors">
            <Search size={18} />
          </button>
        </div>
        <a
          href={WSP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-[#00B5B5] text-[#00B5B5] px-5 py-2 rounded-md font-bold text-[10px] hover:bg-[#00B5B5] hover:text-white transition-all uppercase tracking-widest"
        >
          Citas Online
        </a>
      </div>

      {/* Mobile Toggle */}
      <div className="lg:hidden">
         <button className="p-2 text-gray-600">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
           </svg>
         </button>
      </div>
    </nav>
  );
};

export default Navbar;
