
import React from 'react';
import { PORTFOLIO_DATA } from '../constants';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';

const Skills: React.FC = () => {
  const categories = Array.from(new Set(PORTFOLIO_DATA.skills.map(s => s.category)));

  return (
    <div className="space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <h2 className="text-4xl font-poppins font-extrabold tracking-tight">Arsenal Tecnológico</h2>
        <p className="text-slate-400 text-lg">Dominio técnico en mecatrónica, desde el diseño estructural hasta la lógica de control avanzada.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="glass p-10 rounded-[40px] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 blur-[60px] rounded-full group-hover:scale-150 transition-transform duration-700"></div>
          <h3 className="text-xl font-bold mb-10 text-white flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center text-indigo-400 text-sm">
              <i className="fas fa-bolt"></i>
            </div>
            Nivel de Especialidad
          </h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PORTFOLIO_DATA.skills} layout="vertical" margin={{ left: 50, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" hide domain={[0, 100]} />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  tickLine={false}
                  axisLine={false}
                  width={120}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                  contentStyle={{ 
                    backgroundColor: '#0f172a', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    borderRadius: '16px',
                    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)'
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="level" radius={[0, 8, 8, 0]} animationDuration={2000} barSize={20}>
                  {PORTFOLIO_DATA.skills.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={`url(#gradient-${index})`} />
                  ))}
                </Bar>
                <defs>
                  {PORTFOLIO_DATA.skills.map((_, index) => (
                    <linearGradient key={`gradient-${index}`} id={`gradient-${index}`} x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  ))}
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {categories.map((cat, idx) => (
            <div 
              key={cat} 
              className={`glass p-8 rounded-[32px] border-white/5 hover:border-indigo-500/30 transition-all duration-500 stagger-${(idx % 4) + 1}`}
            >
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-lg font-bold text-white tracking-wide">{cat}</h4>
                <div className="h-px flex-1 mx-6 bg-white/5"></div>
              </div>
              <div className="flex flex-wrap gap-3">
                {PORTFOLIO_DATA.skills
                  .filter(s => s.category === cat)
                  .map(skill => (
                    <span 
                      key={skill.name} 
                      className="group px-4 py-2 rounded-xl bg-white/5 text-slate-300 text-sm border border-white/10 hover:bg-indigo-600 hover:text-white hover:border-indigo-500 transition-all duration-300 cursor-default flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 group-hover:bg-white transition-colors"></span>
                      {skill.name}
                    </span>
                  ))
                }
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
