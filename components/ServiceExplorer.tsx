
import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { ServiceCategory, ServiceDetail, MarketplaceJob, MarketplaceBid } from '../types';
import { MarketplaceCustomer } from './MarketplaceCustomer';

interface ServiceExplorerProps {
  recommendedCategory: ServiceCategory | null;
  aiRecommendation: any;
  onClearAI: () => void;
  onServiceClick: (service: ServiceDetail) => void;
  marketplaceJobs: MarketplaceJob[];
  marketplaceBids: MarketplaceBid[];
  onPostMarketplaceJob: (job: Partial<MarketplaceJob>) => void;
  onSelectMarketplaceBid: (jobId: string, bid: MarketplaceBid) => void;
}

export const ServiceExplorer: React.FC<ServiceExplorerProps> = ({ 
  recommendedCategory, aiRecommendation, onClearAI, onServiceClick, 
  marketplaceJobs, marketplaceBids, onPostMarketplaceJob, onSelectMarketplaceBid
}) => {
  const [activeMode, setActiveMode] = useState<'fixed' | 'custom'>('fixed');
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'All'>('All');

  const filteredServices = activeCategory === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <div className="relative py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* AI Result - Smart Contextual Hero */}
        {aiRecommendation && (
          <div className="mb-24 animate-in zoom-in duration-500">
            <div className="bg-slate-900 rounded-[4rem] p-12 md:p-20 border border-white/10 shadow-3xl flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none rotate-12"><i className="fas fa-brain text-[15rem] text-white"></i></div>
               <div className="w-32 h-32 bg-indigo-500/20 rounded-[2.5rem] flex items-center justify-center text-indigo-400 shrink-0 border border-white/10 floating shadow-[0_0_50px_rgba(99,102,241,0.2)]">
                 <i className="fas fa-microchip text-5xl"></i>
               </div>
               <div className="flex-grow text-center lg:text-left relative z-10">
                 <span className="text-indigo-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Neural Diagnosis Results</span>
                 <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-tight">{aiRecommendation.title}</h2>
                 <p className="text-slate-400 text-xl md:text-2xl font-medium leading-relaxed max-w-3xl">{aiRecommendation.solution}</p>
               </div>
               <div className="flex flex-col gap-4 relative z-10 w-full lg:w-auto">
                 <button onClick={() => { const matched = SERVICES.find(s => s.category === recommendedCategory); if (matched) onServiceClick(matched); }} className="btn-3d btn-3d-indigo text-white px-14 py-6 rounded-3xl font-black text-2xl tracking-tight">Deploy Solution</button>
                 <button onClick={onClearAI} className="text-slate-500 hover:text-white font-bold transition-colors text-xs uppercase tracking-[0.2em]">Discard Analysis</button>
               </div>
            </div>
          </div>
        )}

        {/* Dynamic Mode Switcher */}
        <div className="flex flex-col items-center mb-20">
          <div className="bg-white p-2.5 rounded-[3rem] shadow-2xl border border-slate-100 flex gap-2 w-full max-w-2xl relative z-20">
            <button 
              onClick={() => setActiveMode('fixed')}
              className={`flex-1 py-6 rounded-[2.5rem] font-black text-xs md:text-sm uppercase tracking-[0.2em] transition-all duration-700 flex items-center justify-center gap-4 relative overflow-hidden ${
                activeMode === 'fixed' ? 'bg-indigo-600 text-white shadow-indigo-200 shadow-2xl translate-y-[-4px]' : 'text-slate-400 hover:text-indigo-600'
              }`}
            >
              <i className="fas fa-box-open text-lg"></i>
              Fixed Packages
            </button>
            <button 
              onClick={() => setActiveMode('custom')}
              className={`flex-1 py-6 rounded-[2.5rem] font-black text-xs md:text-sm uppercase tracking-[0.2em] transition-all duration-700 flex items-center justify-center gap-4 relative overflow-hidden ${
                activeMode === 'custom' ? 'bg-indigo-600 text-white shadow-indigo-200 shadow-2xl translate-y-[-4px]' : 'text-slate-400 hover:text-indigo-600'
              }`}
            >
              <i className="fas fa-hand-sparkles text-lg"></i>
              Custom Services
            </button>
          </div>
        </div>

        {/* Swiping Viewport */}
        <div className="relative overflow-hidden w-full pb-10">
          <div 
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] will-change-transform"
            style={{ transform: `translateX(${activeMode === 'fixed' ? '0%' : '-100%'})` }}
          >
            {/* Slide 1: Fixed Packages */}
            <div className="w-full flex-shrink-0 px-1">
              <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
                <h3 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Standard Protocols</h3>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 mask-linear-right">
                  {['All', ...Object.values(ServiceCategory)].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat as any)}
                      className={`btn-3d px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all whitespace-nowrap ${
                        activeCategory === cat ? 'bg-indigo-600 text-white shadow-indigo-200' : 'bg-white text-slate-500 border border-slate-100 shadow-sm'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {filteredServices.map((service) => (
                  <div 
                    key={service.id} 
                    onClick={() => onServiceClick(service)}
                    className="group card-3d glass rounded-[3.5rem] p-12 border border-white/60 shadow-xl flex flex-col hover:bg-white transition-all cursor-pointer relative overflow-hidden"
                  >
                    <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 mb-10 group-hover:scale-110 transition-transform duration-700 shadow-inner group-hover:rotate-6">
                      <i className={`${service.icon} text-4xl`}></i>
                    </div>
                    <div className="mb-12">
                      <h4 className="text-3xl font-black text-slate-900 mb-4 tracking-tight group-hover:text-indigo-600 transition-colors">{service.name}</h4>
                      <p className="text-slate-500 font-medium text-lg leading-relaxed line-clamp-3">{service.description}</p>
                    </div>
                    <div className="mt-auto flex justify-between items-end border-t border-slate-50 pt-8">
                      <div>
                        <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest block mb-1">Standard Rate</span>
                        <span className="text-4xl font-black text-slate-900">৳{service.price}</span>
                      </div>
                      <div className="btn-3d btn-3d-indigo w-16 h-16 rounded-[1.8rem] flex items-center justify-center text-white">
                        <i className="fas fa-arrow-right text-xl"></i>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide 2: Custom Services */}
            <div className="w-full flex-shrink-0 px-1">
              <div className="animate-in fade-in zoom-in-95 duration-700 delay-150">
                <MarketplaceCustomer 
                  jobs={marketplaceJobs}
                  bids={marketplaceBids}
                  onPostJob={onPostMarketplaceJob}
                  onSelectBid={onSelectMarketplaceBid}
                  onConfirmPayment={() => {}} // Handle elsewhere
                  onCompleteJob={() => {}}
                  onRaiseDispute={() => {}}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
