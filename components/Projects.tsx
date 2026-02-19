
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';

const Projects: React.FC = () => {
  return (
    <div className="space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/5 pb-8">
        <div className="space-y-4">
          <h2 className="text-4xl font-poppins font-extrabold tracking-tight">Proyectos Destacados</h2>
          <p className="text-slate-400 max-w-xl text-lg">Soluciones de ingeniería aplicadas a retos de automatización, robótica competitiva y sustentabilidad.</p>
        </div>
        <button className="group text-indigo-400 font-bold hover:text-white transition-all flex items-center gap-3 bg-white/5 px-6 py-3 rounded-2xl hover:bg-indigo-600">
          Explorar Más <i className="fas fa-arrow-right text-sm group-hover:translate-x-2 transition-transform"></i>
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {PORTFOLIO_DATA.projects.map((project, idx) => (
          <div 
            key={project.id} 
            className={`group relative glass rounded-[40px] overflow-hidden border-white/5 shadow-xl hover:shadow-indigo-500/10 transition-all duration-700 reveal stagger-${(idx % 4) + 1}`}
          >
            <div className="aspect-[16/10] overflow-hidden relative">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out brightness-90 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
              
              <div className="absolute top-6 left-6 flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-[0.2em] font-black px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md text-indigo-300 border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-10 space-y-5">
              <div className="space-y-2">
                <h3 className="text-2xl font-poppins font-extrabold text-white group-hover:text-indigo-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <div className="w-10 h-1 bg-indigo-500 rounded-full group-hover:w-20 transition-all duration-500"></div>
              </div>
              <p className="text-slate-400 leading-relaxed text-sm lg:text-base">
                {project.description}
              </p>
              <div className="pt-4">
                <a 
                  href={project.link} 
                  className="inline-flex items-center gap-3 text-white font-bold text-sm uppercase tracking-widest hover:text-indigo-400 transition-colors"
                >
                  Documentación <i className="fas fa-arrow-right text-[10px]"></i>
                </a>
              </div>
            </div>
            
            {/* Technical Detail Ornament */}
            <div className="absolute bottom-4 right-8 text-[8px] font-mono text-slate-700 uppercase tracking-[0.4em] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              Project_ID_{project.id.toString().padStart(3, '0')} // Version 2.1.0
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
