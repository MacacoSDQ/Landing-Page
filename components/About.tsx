
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';

const About: React.FC = () => {
  return (
    <div className="grid md:grid-cols-3 gap-16 items-start">
      <div className="md:col-span-1 space-y-6">
        <h2 className="text-4xl font-poppins font-extrabold tracking-tight">Sobre mí</h2>
        <div className="w-16 h-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
        <div className="pt-4 text-slate-500 font-medium italic">
          "La ingeniería no solo construye máquinas, construye el futuro."
        </div>
      </div>
      
      <div className="md:col-span-2 space-y-8 text-slate-400 text-lg leading-relaxed">
        <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-indigo-500 first-letter:mr-3 first-letter:float-left">
          {PORTFOLIO_DATA.bio}
        </p>
        <p>
          Me apasiona la forma en que los componentes mecánicos y el software se unen para crear soluciones inteligentes. Mi experiencia en competencias internacionales como la <strong>WRO</strong> y <strong>FLL</strong> me ha enseñado el valor de la perseverancia y la innovación técnica.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
          <div className="glass p-8 rounded-[32px] group hover:bg-indigo-600/10 transition-colors duration-500">
            <div className="text-5xl font-extrabold text-white mb-3 flex items-baseline gap-2">
              1º
              <span className="text-indigo-500 text-base font-bold animate-pulse">Rank</span>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-indigo-400 font-bold group-hover:translate-x-1 transition-transform">Lugar WRO Sumo</p>
          </div>
          <div className="glass p-8 rounded-[32px] group hover:bg-purple-600/10 transition-colors duration-500">
            <div className="text-5xl font-extrabold text-white mb-3">T-eco</div>
            <p className="text-xs uppercase tracking-[0.2em] text-purple-400 font-bold group-hover:translate-x-1 transition-transform">Graduado con honores</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
