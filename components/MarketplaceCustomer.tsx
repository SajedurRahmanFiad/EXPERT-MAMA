
import React, { useState, useEffect } from 'react';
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
  const [livePulse, setLivePulse] = useState(0);

  const [newJob, setNewJob] = useState({
    title: '', description: '', category: ServiceCategory.CLEANING, budget: 0
  });

  useEffect(() => {
    const interval = setInterval(() => setLivePulse(p => (p + 1) % 100), 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPostJob(newJob);
    setIsWizardOpen(false);
    setWizardStep(1);
    setNewJob({ title: '', description: '', category: ServiceCategory.CLEANING, budget: 0 });
  };

  const getBidsForJob = (jobId: string) => bids.filter(b => b.jobId === jobId);

  return (
    <div className="space-y-12">
      {/* Live Marketplace Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: 'Active Mamas', value: '1,248', icon: 'fa-users', color: 'text-emerald-500' },
          { label: 'Live Requests', value: '42', icon: 'fa-bolt', color: 'text-amber-500' },
          { label: 'Total Saved', value: '৳14M+', icon: 'fa-shield-heart', color: 'text-indigo-500' },
          { label: 'Mama Rating', value: '4.95', icon: 'fa-star', color: 'text-yellow-500' }
        ].map(stat => (
          <div key={stat.label} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 group hover:scale-105 transition-transform">
            <div className={`w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center ${stat.color} text-xl border border-slate-100 group-hover:bg-white`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <div>
              <span className="block text-2xl font-black text-slate-900">{stat.value}</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Request Board Box */}
      <div className="bg-white rounded-[3.5rem] border border-slate-200 shadow-2xl overflow-hidden">
        {/* Board Header */}
        <div className="bg-slate-900 p-10 md:p-12 text-white flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-2">Marketplace Board</h2>
            <p className="text-slate-400 font-medium">Post your custom requirement and let experts bid for it.</p>
          </div>
          <button 
            onClick={() => setIsWizardOpen(true)}
            className="btn-3d btn-3d-indigo text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center gap-3 shrink-0"
          >
            <i className="fas fa-plus"></i>
            Create New Request
          </button>
        </div>

        {/* Board Body: Posts List */}
        <div className="p-6 md:p-12 space-y-8 bg-slate-50/50">
          {jobs.length === 0 ? (
            <div className="text-center py-32">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                <i className="fas fa-clipboard-list text-4xl text-slate-200"></i>
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">The board is currently empty</h3>
              <p className="text-slate-400 font-medium mb-8 max-w-sm mx-auto">No custom requests have been posted yet. Be the first to launch a protocol!</p>
              <button 
                onClick={() => setIsWizardOpen(true)}
                className="text-indigo-600 font-black uppercase text-xs tracking-widest hover:underline"
              >
                + Start your first request
              </button>
            </div>
          ) : (
            <div className="grid gap-8">
              {jobs.map(job => (
                <div key={job.id} className="group bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl relative transition-all hover:translate-y-[-4px]">
                  <div className="flex flex-col lg:flex-row gap-10">
                    <div className="flex-grow">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`w-2.5 h-2.5 rounded-full ${job.status === 'open' ? 'bg-indigo-600 animate-pulse' : 'bg-slate-300'}`}></div>
                        <span className={`text-[10px] font-black uppercase tracking-[0.3em] ${job.status === 'open' ? 'text-indigo-600' : 'text-slate-400'}`}>
                          {job.status === 'open' ? 'Active Pipeline' : job.status}
                        </span>
                      </div>
                      <h3 className="text-2xl font-black text-slate-900 mb-4">{job.title}</h3>
                      <p className="text-slate-500 font-medium mb-8 max-w-2xl">{job.description}</p>
                      <div className="flex flex-wrap gap-8 items-center">
                        <div className="px-5 py-2.5 bg-slate-50 rounded-xl border border-slate-100"><span className="text-xl font-black text-slate-900">৳{job.budget}</span></div>
                        <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">{getBidsForJob(job.id).length} MAMA BIDS</span>
                      </div>
                    </div>
                    <div className="shrink-0 flex items-center gap-4">
                      {job.status === 'open' ? (
                        <button 
                          onClick={() => setViewingBidsFor(viewingBidsFor === job.id ? null : job.id)} 
                          className={`btn-3d px-10 py-5 rounded-2xl font-black text-lg transition-all ${viewingBidsFor === job.id ? 'bg-slate-900 text-white' : 'btn-3d-indigo text-white'}`}
                        >
                          {viewingBidsFor === job.id ? 'Hide Bids' : 'Review Mamas'}
                        </button>
                      ) : (
                        <div className="px-10 py-5 bg-slate-100 rounded-2xl font-black text-slate-400 uppercase text-xs tracking-widest">{job.status}</div>
                      )}
                    </div>
                  </div>
                  {viewingBidsFor === job.id && (
                    <div className="mt-10 pt-10 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-top-4 duration-500">
                      {getBidsForJob(job.id).length === 0 ? (
                        <div className="col-span-full py-10 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                          <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Waiting for expert responses...</p>
                        </div>
                      ) : (
                        getBidsForJob(job.id).map(bid => (
                          <div key={bid.id} className="bg-slate-50 p-8 rounded-[2rem] border border-slate-200 hover:border-indigo-200 transition-all">
                            <div className="flex justify-between items-start mb-6">
                              <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm overflow-hidden">
                                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${bid.mamaId}`} className="w-full h-full object-cover" alt="mama" />
                                </div>
                                <div>
                                  <h5 className="text-lg font-black text-slate-900">{bid.mamaName}</h5>
                                  <div className="flex items-center gap-2 text-indigo-600 font-bold text-[10px] uppercase">
                                    <i className="fas fa-star text-yellow-400"></i> 4.9 Rating
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="block text-xl font-black">৳{bid.price}</span>
                                <span className="text-[10px] font-bold text-emerald-500 uppercase">{bid.eta} Arrival</span>
                              </div>
                            </div>
                            <p className="text-slate-600 font-medium italic mb-8 text-sm leading-relaxed">"{bid.note}"</p>
                            <button onClick={() => onSelectBid(job.id, bid)} className="btn-3d btn-3d-indigo text-white w-full py-4 rounded-xl font-black text-sm uppercase">Accept This Bid</button>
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

      {isWizardOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/95 backdrop-blur-2xl animate-in fade-in duration-300">
          <div className="bg-white rounded-[4rem] p-16 w-full max-w-2xl shadow-3xl">
            <div className="flex justify-between items-center mb-10">
               <div className="flex gap-2">
                 {[1, 2, 3].map(s => <div key={s} className={`h-2 rounded-full transition-all duration-500 ${wizardStep >= s ? 'w-12 bg-indigo-600' : 'w-4 bg-slate-100'}`}></div>)}
               </div>
               <button onClick={() => setIsWizardOpen(false)} className="text-slate-300 hover:text-slate-600"><i className="fas fa-times text-xl"></i></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-10">
              {wizardStep === 1 && (
                <div className="animate-in slide-in-from-right-8">
                  <h3 className="text-4xl font-black text-slate-900 mb-8">Service Category</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.values(ServiceCategory).map(cat => (
                      <button key={cat} type="button" onClick={() => { setNewJob({...newJob, category: cat}); setWizardStep(2); }} className="p-6 rounded-3xl border-2 border-slate-100 hover:border-indigo-600 hover:bg-indigo-50 text-left transition-all">
                        <span className="block font-black text-slate-800">{cat}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {wizardStep === 2 && (
                <div className="animate-in slide-in-from-right-8">
                  <h3 className="text-4xl font-black text-slate-900 mb-8">What happened?</h3>
                  <div className="space-y-6">
                    <input type="text" placeholder="Job Title" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-indigo-600 text-xl font-bold" value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} />
                    <textarea placeholder="Tell us more about the issue..." rows={4} className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 outline-none focus:border-indigo-600 font-medium" value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} />
                  </div>
                  <div className="flex gap-4 mt-10">
                    <button type="button" onClick={() => setWizardStep(1)} className="flex-grow py-5 rounded-2xl font-black border border-slate-100 uppercase text-xs">Back</button>
                    <button type="button" onClick={() => setWizardStep(3)} className="flex-grow btn-3d btn-3d-indigo text-white py-5 rounded-2xl font-black uppercase text-xs">Next</button>
                  </div>
                </div>
              )}
              {wizardStep === 3 && (
                <div className="animate-in slide-in-from-right-8">
                  <h3 className="text-4xl font-black text-slate-900 mb-8">Budget Goal</h3>
                  <div className="relative mb-12">
                    <span className="absolute left-8 top-1/2 -translate-y-1/2 text-3xl font-black text-slate-400">৳</span>
                    <input type="number" className="w-full bg-indigo-50 border-2 border-indigo-100 rounded-[2.5rem] px-16 py-8 outline-none text-5xl font-black text-indigo-700" value={newJob.budget} onChange={e => setNewJob({...newJob, budget: parseInt(e.target.value)})} />
                  </div>
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setWizardStep(2)} className="flex-grow py-5 rounded-2xl font-black border border-slate-100 uppercase text-xs">Back</button>
                    <button type="submit" className="flex-grow btn-3d btn-3d-indigo text-white py-5 rounded-2xl font-black uppercase text-xs">Submit Request</button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
