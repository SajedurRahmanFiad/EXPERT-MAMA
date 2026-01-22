
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MarketplaceJob, MarketplaceBid, ServiceCategory } from '../types';

interface MarketplaceCustomerProps {
  jobs: MarketplaceJob[];
  bids: MarketplaceBid[];
  onPostJob: (job: Partial<MarketplaceJob>) => void;
  onSelectBid: (jobId: string, bid: MarketplaceBid) => void;
  onConfirmPayment: (jobId: string) => void;
  onCompleteJob: (jobId: string) => void;
  onRaiseDispute: (jobId: string) => void;
}

export const MarketplaceCustomer: React.FC<MarketplaceCustomerProps> = ({ 
  jobs, bids, onPostJob, onSelectBid, onConfirmPayment, onCompleteJob, onRaiseDispute 
}) => {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [viewingBidsFor, setViewingBidsFor] = useState<string | null>(null);

  const [newJob, setNewJob] = useState({
    title: '', description: '', category: ServiceCategory.CLEANING, budget: 1500
  });

  const handleOpenWizard = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWizardOpen(true);
    setWizardStep(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPostJob(newJob);
    setIsWizardOpen(false);
    setWizardStep(1);
    setNewJob({ title: '', description: '', category: ServiceCategory.CLEANING, budget: 1500 });
  };

  const getBidsForJob = (jobId: string) => bids.filter(b => b.jobId === jobId);

  // The Wizard component using a Portal to escape parent transforms
  const WizardModal = () => {
    return createPortal(
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-10 bg-slate-900/90 backdrop-blur-xl animate-in fade-in duration-300">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 w-full max-w-2xl shadow-[0_50px_100px_rgba(0,0,0,0.5)] relative overflow-hidden">
          {/* Header */}
          <div className="flex justify-between items-center mb-12">
            <div>
              <div className="flex gap-1.5 mb-4">
                {[1, 2, 3].map(s => (
                  <div key={s} className={`h-1.5 rounded-full transition-all duration-700 ${wizardStep >= s ? 'w-10 bg-indigo-600' : 'w-3 bg-slate-100'}`}></div>
                ))}
              </div>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">
                {wizardStep === 1 ? 'Select Category' : wizardStep === 2 ? 'Problem Details' : 'Set Budget'}
              </h3>
            </div>
            <button 
              type="button" 
              onClick={() => setIsWizardOpen(false)} 
              className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all flex items-center justify-center"
            >
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {wizardStep === 1 && (
              <div className="grid grid-cols-2 gap-4 animate-in slide-in-from-right-8 duration-500">
                {Object.values(ServiceCategory).map(cat => (
                  <button 
                    key={cat} 
                    type="button" 
                    onClick={() => { setNewJob({...newJob, category: cat}); setWizardStep(2); }} 
                    className={`p-6 rounded-3xl border-2 text-left transition-all group ${newJob.category === cat ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-100 hover:border-indigo-100'}`}
                  >
                    <span className={`block font-black text-xs uppercase tracking-widest ${newJob.category === cat ? 'text-white' : 'text-slate-500 group-hover:text-indigo-600'}`}>{cat}</span>
                  </button>
                ))}
              </div>
            )}

            {wizardStep === 2 && (
              <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
                <input 
                  type="text" required placeholder="What needs fixing?"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-600 text-xl font-bold"
                  value={newJob.title}
                  onChange={e => setNewJob({...newJob, title: e.target.value})}
                />
                <textarea 
                  placeholder="Describe the issue in detail..." required rows={4}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-600 font-medium"
                  value={newJob.description}
                  onChange={e => setNewJob({...newJob, description: e.target.value})}
                />
                <div className="flex gap-4">
                  <button type="button" onClick={() => setWizardStep(1)} className="flex-grow py-5 rounded-2xl font-black text-slate-400 uppercase text-xs tracking-widest">Back</button>
                  <button type="button" onClick={() => newJob.title && newJob.description ? setWizardStep(3) : null} className="flex-grow btn-3d btn-3d-indigo text-white py-5 rounded-2xl font-black uppercase text-xs tracking-widest">Next Step</button>
                </div>
              </div>
            )}

            {wizardStep === 3 && (
              <div className="animate-in slide-in-from-right-8 duration-500 text-center">
                <div className="mb-12">
                   <div className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Estimated Solution Value</div>
                   <div className="flex items-center justify-center gap-4">
                     <span className="text-4xl font-black text-slate-300">৳</span>
                     <input 
                        type="number" required
                        className="w-40 bg-indigo-50 border-2 border-indigo-100 rounded-[2rem] px-6 py-6 outline-none text-5xl font-black text-indigo-700 text-center"
                        value={newJob.budget}
                        onChange={e => setNewJob({...newJob, budget: parseInt(e.target.value)})}
                     />
                   </div>
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setWizardStep(2)} className="flex-grow py-5 rounded-2xl font-black text-slate-400 uppercase text-xs tracking-widest">Back</button>
                  <button type="submit" className="flex-grow btn-3d btn-3d-indigo text-white py-5 rounded-2xl font-black uppercase text-xs tracking-widest">Launch Protocol</button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>,
      document.body
    );
  };

  return (
    <div className="space-y-12">
      {/* Stats Header Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Mamas', value: '1,248', icon: 'fa-users', color: 'text-emerald-500' },
          { label: 'Live Leads', value: '42', icon: 'fa-bolt', color: 'text-amber-500' },
          { label: 'Avg Bid Rate', value: '৳1.2k', icon: 'fa-tag', color: 'text-indigo-500' },
          { label: 'Platform Trust', value: '99%', icon: 'fa-shield-heart', color: 'text-rose-500' }
        ].map(stat => (
          <div key={stat.label} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center ${stat.color} text-sm`}><i className={`fas ${stat.icon}`}></i></div>
            <div>
              <span className="block text-xl font-black text-slate-900 leading-none">{stat.value}</span>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Unified Board Box */}
      <div className="bg-white rounded-[3rem] border border-slate-200 shadow-[0_30px_60px_rgba(0,0,0,0.1)] overflow-hidden">
        {/* Board Dark Header */}
        <div className="bg-slate-900 p-8 md:p-12 text-white flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <h2 className="text-3xl font-black tracking-tight">Marketplace Board</h2>
            </div>
            <p className="text-slate-400 font-medium">Post your requirement and let experts bid for your task.</p>
          </div>
          <button 
            type="button"
            onClick={handleOpenWizard}
            className="btn-3d btn-3d-indigo text-white px-10 py-4 rounded-2xl font-black text-lg flex items-center gap-3 shrink-0 active:scale-95"
          >
            <i className="fas fa-plus-circle"></i>
            Create New Request
          </button>
        </div>

        {/* Board Body: The Posts List */}
        <div className="p-4 md:p-10 bg-slate-50/50 min-h-[400px]">
          {jobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 border border-slate-100">
                <i className="fas fa-inbox text-slate-200 text-3xl"></i>
              </div>
              <h4 className="text-xl font-black text-slate-800 mb-2">No active requests on the board</h4>
              <p className="text-slate-400 text-sm font-medium mb-8 max-w-xs">Be the first to post a custom job and start receiving professional bids.</p>
              <button 
                type="button" 
                onClick={handleOpenWizard}
                className="text-indigo-600 font-black uppercase text-xs tracking-widest hover:underline"
              >
                + Start your first request
              </button>
            </div>
          ) : (
            <div className="grid gap-6">
              {jobs.map(job => (
                <div key={job.id} className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-lg group relative hover:border-indigo-200 transition-all">
                  <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[9px] font-black uppercase tracking-[0.2em] border border-indigo-100">
                          {job.category}
                        </span>
                        <span className="text-slate-300 font-bold text-[10px]">ID: {job.id.slice(-6).toUpperCase()}</span>
                      </div>
                      <h3 className="text-2xl font-black text-slate-900 mb-3">{job.title}</h3>
                      <p className="text-slate-500 font-medium text-sm mb-6 line-clamp-1 italic">"{job.description}"</p>
                      
                      <div className="flex items-center gap-10">
                        <div className="flex flex-col">
                           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Budget</span>
                           <span className="text-xl font-black text-slate-900 leading-none">৳{job.budget}</span>
                        </div>
                        <div className="w-px h-8 bg-slate-100"></div>
                        <div className="flex flex-col">
                           <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">MAMA BIDS</span>
                           <span className="text-xl font-black text-indigo-600 leading-none">{getBidsForJob(job.id).length} Active</span>
                        </div>
                      </div>
                    </div>

                    <div className="w-full lg:w-auto">
                      {job.status === 'open' ? (
                        <button 
                          type="button"
                          onClick={() => setViewingBidsFor(viewingBidsFor === job.id ? null : job.id)}
                          className={`btn-3d w-full lg:w-auto px-10 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${viewingBidsFor === job.id ? 'bg-slate-900 text-white shadow-none' : 'btn-3d-indigo text-white'}`}
                        >
                          {viewingBidsFor === job.id ? 'Hide Pipeline' : 'Review Pipeline'}
                        </button>
                      ) : (
                        <div className="px-10 py-4 bg-slate-100 rounded-xl font-black text-slate-400 uppercase text-[10px] tracking-widest text-center">
                          {job.status.replace('-', ' ')}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Inline Bids View */}
                  {viewingBidsFor === job.id && (
                    <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-top-4 duration-500">
                      {getBidsForJob(job.id).length === 0 ? (
                        <div className="col-span-full py-12 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                          <i className="fas fa-satellite-dish text-indigo-200 text-xl mb-3 animate-pulse"></i>
                          <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Waiting for expert proposals...</p>
                        </div>
                      ) : (
                        getBidsForJob(job.id).map(bid => (
                          <div key={bid.id} className="bg-slate-50 p-6 rounded-2xl border border-slate-200 hover:border-indigo-200 transition-all flex flex-col justify-between">
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-100 overflow-hidden">
                                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${bid.mamaId}`} className="w-full h-full object-cover" alt="mama" />
                                </div>
                                <div>
                                  <h5 className="font-black text-slate-900 text-sm">{bid.mamaName}</h5>
                                  <span className="text-amber-500 font-black text-[10px] flex items-center gap-1 uppercase">
                                    <i className="fas fa-star"></i> 4.9 PRO
                                  </span>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="block text-lg font-black text-indigo-600">৳{bid.price}</span>
                                <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-tighter">{bid.eta} Arrival</span>
                              </div>
                            </div>
                            <p className="text-slate-600 font-medium italic mb-6 text-xs leading-relaxed">"{bid.note}"</p>
                            <button 
                              type="button" 
                              onClick={() => onSelectBid(job.id, bid)} 
                              className="btn-3d btn-3d-white text-indigo-600 w-full py-3 rounded-xl font-black text-[10px] uppercase border border-indigo-100"
                            >
                              Accept Bid
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Render the Wizard using Portal */}
      {isWizardOpen && <WizardModal />}
    </div>
  );
};
