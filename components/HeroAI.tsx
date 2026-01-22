
import React, { useState } from 'react';
import { diagnoseProblem, getSmartRecommendation } from '../services/gemini';
import { ServiceCategory } from '../types';

interface HeroAIProps {
  onRecommendation: (category: ServiceCategory, aiResponse: any) => void;
}

export const HeroAI: React.FC<HeroAIProps> = ({ onRecommendation }) => {
  const [query, setQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsAnalyzing(true);
    const category = await diagnoseProblem(query);
    const recommendation = await getSmartRecommendation(query);
    
    setIsAnalyzing(false);
    if (category) {
      onRecommendation(category as ServiceCategory, recommendation);
    }
  };

  return (
    <div className="relative overflow-hidden bg-slate-900 pt-32 pb-40">
      {/* Dynamic 3D Circles with smoother falloff */}
      <div className="absolute top-[-15%] left-[-10%] w-[50rem] h-[50rem] bg-indigo-600/15 rounded-full blur-[160px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[40rem] h-[40rem] bg-violet-600/15 rounded-full blur-[140px] animate-pulse pointer-events-none" style={{ animationDelay: '1.5s' }}></div>
      
      {/* Background Grid Pattern for depth */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      {/* Floating 3D Icons Decorations */}
      <div className="absolute top-60 left-[10%] floating opacity-10 hidden lg:block" style={{ animationDuration: '6s' }}>
        <i className="fas fa-screwdriver-wrench text-7xl text-white rotate-12"></i>
      </div>
      <div className="absolute bottom-60 right-[10%] floating opacity-10 hidden lg:block" style={{ animationDuration: '7s' }}>
        <i className="fas fa-bolt-lightning text-7xl text-white -rotate-12"></i>
      </div>

      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        <div className="flex flex-col items-center mb-12">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] backdrop-blur-xl">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-ping"></span>
              সমস্যা আপনার, সমাধান মামার
            </div>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.85]">
          Fix Your Home <br/>
          <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent italic">In One Tap.</span>
        </h1>
        
        <p className="text-slate-400 text-lg md:text-2xl mb-16 max-w-2xl mx-auto font-medium leading-relaxed opacity-80">
          Explain your trouble, let our <span className="text-white font-bold">Neural Engine</span> diagnose the perfect fix instantly.
        </p>

        <form onSubmit={handleSubmit} className="relative max-w-3xl mx-auto perspective-2000">
          <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500/30 to-purple-500/30 rounded-[2.5rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
          <div className="relative bg-slate-800/60 backdrop-blur-3xl rounded-[2.2rem] p-3.5 flex items-center shadow-[0_30px_70px_rgba(0,0,0,0.6)] border border-white/10 group">
            <div className="flex-grow px-6">
              <input 
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Describe what's broken..."
                className="w-full bg-transparent border-none focus:outline-none focus:ring-0 text-white text-xl placeholder-slate-500 py-4 font-bold"
              />
            </div>
            <button 
              disabled={isAnalyzing}
              className="btn-3d btn-3d-indigo text-white px-12 py-5 rounded-[1.6rem] font-black text-lg flex items-center gap-3 disabled:opacity-50 min-w-[180px] justify-center overflow-hidden"
            >
              {isAnalyzing ? (
                <>
                  <i className="fas fa-dna animate-pulse"></i>
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <i className="fas fa-sparkles text-sm"></i>
                  <span>Fix It</span>
                </>
              )}
            </button>
          </div>
          
          <div className="mt-8 flex flex-wrap justify-center gap-3 opacity-60 hover:opacity-100 transition-opacity">
            {['Noisy AC', 'Gas Leak', 'Home Deep Clean', 'Cockroach Problem'].map((suggestion) => (
              <button 
                key={suggestion}
                type="button"
                onClick={() => setQuery(suggestion)}
                className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 text-[10px] font-black uppercase tracking-widest transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </form>
      </div>
      
      {/* Subtle bottom fade mask */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent pointer-events-none"></div>
    </div>
  );
};
