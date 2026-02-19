
import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-20 items-center">
      <div className="space-y-12">
        <div className="space-y-6">
          <h2 className="text-5xl font-poppins font-extrabold tracking-tight">Hablemos</h2>
          <p className="text-slate-400 text-xl leading-relaxed border-l-4 border-indigo-600 pl-8 py-2">
            ¿Tienes una idea innovadora o buscas un perfil técnico para tu equipo? Estoy a un mensaje de distancia.
          </p>
        </div>

        <div className="space-y-8">
          <div className="flex items-center gap-6 group">
            <div className="w-16 h-16 rounded-3xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
              <i className="fas fa-envelope text-xl"></i>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-black uppercase tracking-widest mb-1">Email</p>
              <a href={`mailto:${PORTFOLIO_DATA.email}`} className="text-xl font-bold hover:text-indigo-400 transition-colors">
                {PORTFOLIO_DATA.email}
              </a>
            </div>
          </div>
          
          <div className="flex items-center gap-6 group">
            <div className="w-16 h-16 rounded-3xl bg-green-500/10 flex items-center justify-center text-green-400 border border-green-500/20 group-hover:bg-green-500 group-hover:text-white transition-all duration-500">
              <i className="fas fa-phone text-xl"></i>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-black uppercase tracking-widest mb-1">WhatsApp</p>
              <p className="text-xl font-bold text-slate-200">{PORTFOLIO_DATA.phone}</p>
            </div>
          </div>

          <div className="flex items-center gap-6 group">
            <div className="w-16 h-16 rounded-3xl bg-pink-500/10 flex items-center justify-center text-pink-400 border border-pink-500/20 group-hover:bg-pink-500 group-hover:text-white transition-all duration-500">
              <i className="fas fa-map-marker-alt text-xl"></i>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-black uppercase tracking-widest mb-1">Ubicación</p>
              <p className="text-xl font-bold text-slate-200">{PORTFOLIO_DATA.location}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-5 pt-4">
          {['github', 'linkedin', 'twitter'].map((social) => (
            <a 
              key={social}
              href="#" 
              className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-600 hover:scale-110 transition-all duration-300 shadow-lg"
            >
              <i className={`fab fa-${social} text-2xl`}></i>
            </a>
          ))}
        </div>
      </div>

      <div className="glass p-12 rounded-[48px] border-white/5 relative overflow-hidden group shadow-2xl">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-600/5 blur-[80px] rounded-full group-hover:scale-150 transition-transform duration-1000"></div>
        
        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Tu nombre</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:bg-white/[0.08] transition-all text-white placeholder:text-slate-600"
                placeholder="Ej. Marco Aurelio"
              />
            </div>
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Tu email</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:bg-white/[0.08] transition-all text-white placeholder:text-slate-600"
                placeholder="marco@ejemplo.com"
              />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Mensaje</label>
            <textarea 
              rows={5}
              required
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:bg-white/[0.08] transition-all resize-none text-white placeholder:text-slate-600"
              placeholder="¿En qué puedo ayudarte?"
            ></textarea>
          </div>
          <button 
            type="submit"
            disabled={status !== 'idle'}
            className="w-full py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black uppercase tracking-[0.2em] rounded-2xl hover:brightness-110 shadow-xl shadow-indigo-600/20 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 overflow-hidden group/btn"
          >
            {status === 'loading' ? (
              <i className="fas fa-circle-notch animate-spin"></i>
            ) : status === 'success' ? (
              <span className="flex items-center gap-2 animate-bounce">
                ¡Enviado! <i className="fas fa-check-circle"></i>
              </span>
            ) : (
              <>
                Enviar Mensaje
                <i className="fas fa-paper-plane text-xs group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"></i>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
