
import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../constants';

const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
      <div className="space-y-8">
        <div className="stagger-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
          </span>
          Mecatrónica & Innovación Robótica
        </div>
        
        <div className="space-y-4">
          <h1 className="stagger-2 text-6xl sm:text-8xl font-poppins font-extrabold leading-none tracking-tighter">
            Hola, soy <br />
            <span className="gradient-text italic">{PORTFOLIO_DATA.name}</span>
          </h1>
          
          <p className="stagger-3 text-xl text-slate-400 max-w-lg leading-relaxed border-l-2 border-indigo-500/30 pl-6">
            {PORTFOLIO_DATA.role}. Especialista en diseñar el futuro, un engranaje a la vez.
          </p>
        </div>

        <div className="stagger-4 flex flex-wrap gap-5 pt-4">
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl shadow-2xl shadow-indigo-500/40 transition-all active:scale-95 flex items-center gap-2"
          >
            Ver Logros
            <i className="fas fa-chevron-right text-xs group-hover:translate-x-1 transition-transform"></i>
          </button>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl transition-all active:scale-95"
          >
            Contacto
          </button>
        </div>
      </div>

      <div className="relative flex justify-center">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-indigo-500/5 blur-[120px] rounded-full animate-pulse"></div>
        
        <div className="relative stagger-2">
          <div className="relative w-80 h-80 sm:w-[450px] sm:h-[450px] rounded-[40px] overflow-hidden border border-white/10 rotate-2 shadow-2xl group bg-slate-900">
            {!imgError ? (
              <img 
                src={PORTFOLIO_DATA.profileImage} 
                alt="Mascota Tech" 
                onError={() => setImgError(true)}
                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000 ease-out brightness-90 group-hover:brightness-110"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-4">
                <i className="fas fa-cat text-6xl opacity-20"></i>
                <p className="text-xs uppercase tracking-widest font-bold">Imagen no disponible</p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>

          {/* Floating Elements */}
          <div className="absolute -top-6 -right-6 glass p-5 rounded-3xl animate-float shadow-xl border-indigo-500/30">
            <i className="fas fa-cat text-4xl text-pink-400"></i>
          </div>
          <div className="absolute -bottom-8 -left-8 glass p-5 rounded-3xl animate-float delay-200 shadow-xl border-cyan-500/30">
            <i className="fas fa-cogs text-4xl text-cyan-500"></i>
          </div>
          <div className="absolute top-1/4 -left-12 glass p-4 rounded-full animate-float delay-300 shadow-lg border-white/20">
            <i className="fas fa-satellite-dish text-2xl text-indigo-400"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
