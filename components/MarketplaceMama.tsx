
import React, { useState } from 'react';
import { MarketplaceJob, MarketplaceBid, ServiceCategory } from '../types';

interface MarketplaceMamaProps {
  jobs: MarketplaceJob[];
  bids: MarketplaceBid[];
  onPlaceBid: (jobId: string, bid: Partial<MarketplaceBid>) => void;
  mamaId: string;
}

export const MarketplaceMama: React.FC<MarketplaceMamaProps> = ({ jobs, bids, onPlaceBid, mamaId }) => {
  const [activeTab, setActiveTab] = useState<'feed' | 'my-bids'>('feed');
  const [biddingJobId, setBiddingJobId] = useState<string | null>(null);
  const [bidForm, setBidForm] = useState({
    price: 0,
    eta: '',
    note: ''
  });

  const openJobs = jobs.filter(j => j.status === 'open');
  const myBids = bids.filter(b => b.mamaId === mamaId);

  const handleSubmitBid = (e: React.FormEvent) => {
    e.preventDefault();
    if (biddingJobId) {
      onPlaceBid(biddingJobId, bidForm);
      setBiddingJobId(null);
      setBidForm({ price: 0, eta: '', note: '' });
    }
  };

  const getJobForBid = (jobId: string) => jobs.find(j => j.id === jobId);

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Marketplace Hub</h2>
          <p className="text-slate-500 font-medium text-lg">Find high-value custom projects and grow your reputation.</p>
        </div>
        <div className="flex bg-slate-100 p-2 rounded-[1.8rem] border border-slate-200">
          <button 
            onClick={() => setActiveTab('feed')}
            className={`px-8 py-3.5 rounded-[1.5rem] font-black text-sm uppercase transition-all ${activeTab === 'feed' ? 'bg-white text-indigo-600 shadow-lg' : 'text-slate-500'}`}
          >
            Live Feed
          </button>
          <button 
            onClick={() => setActiveTab('my-bids')}
            className={`px-8 py-3.5 rounded-[1.5rem] font-black text-sm uppercase transition-all ${activeTab === 'my-bids' ? 'bg-white text-indigo-600 shadow-lg' : 'text-slate-500'}`}
          >
            My Bids ({myBids.length})
          </button>
        </div>
      </div>

      {activeTab === 'feed' ? (
        <div className="grid gap-8">
          {openJobs.map(job => (
            <div key={job.id} className="card-3d glass rounded-[3rem] p-10 border border-white shadow-xl hover:shadow-indigo-50 transition-all">
              <div className="flex flex-col lg:flex-row gap-10">
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="px-4 py-1.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md shadow-indigo-100">
                      {job.category}
                    </span>
                    <span className="text-slate-400 font-bold text-xs uppercase">
                      Posted by {job.customerName || 'Verified Client'}
                    </span>
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 mb-4">{job.title}</h3>
                  <p className="text-slate-500 text-lg font-medium leading-relaxed mb-10 max-w-4xl">{job.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-10">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Target Budget</span>
                      <span className="text-3xl font-black text-slate-900">৳{job.budget}</span>
                    </div>
                    <div className="h-12 w-px bg-slate-200 hidden md:block"></div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Location Radius</span>
                      <span className="text-lg font-bold text-indigo-600 flex items-center gap-2">
                        <i className="fas fa-location-dot"></i> ~ 2.4 km
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 flex items-center justify-center">
                  {biddingJobId === job.id ? (
                    <div className="bg-slate-900 rounded-[3rem] p-10 text-white w-full max-w-sm border border-white/10 shadow-2xl animate-in zoom-in duration-300">
                      <h4 className="text-2xl font-black mb-8 flex items-center gap-3">
                        <i className="fas fa-gavel text-indigo-400"></i> Place Bid
                      </h4>
                      <form onSubmit={handleSubmitBid} className="space-y-6">
                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">My Service Charge (৳)</label>
                          <input 
                            type="number" required
                            className="w-full bg-white/10 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-500 text-xl font-black"
                            value={bidForm.price}
                            onChange={e => setBidForm({...bidForm, price: parseInt(e.target.value)})}
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Arrival Time</label>
                          <input 
                            type="text" required
                            className="w-full bg-white/10 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-indigo-500"
                            value={bidForm.eta}
                            onChange={e => setBidForm({...bidForm, eta: e.target.value})}
                            placeholder="e.g. within 45 mins"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Professional Note</label>
                          <textarea 
                            className="w-full bg-white/10 border border-white/10 rounded-2xl px-6 py-4 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                            value={bidForm.note}
                            onChange={e => setBidForm({...bidForm, note: e.target.value})}
                            placeholder="Why should the client pick you?"
                          />
                        </div>
                        <div className="flex gap-4 pt-4">
                          <button type="button" onClick={() => setBiddingJobId(null)} className="flex-grow py-4 rounded-2xl font-black border border-white/10 hover:bg-white/10">Cancel</button>
                          <button type="submit" className="flex-grow btn-3d btn-3d-indigo text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm">Send Bid</button>
                        </div>
                      </form>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setBiddingJobId(job.id)}
                      className="btn-3d btn-3d-indigo text-white px-16 py-6 rounded-[2rem] font-black text-2xl group"
                    >
                      Bid Now <i className="fas fa-arrow-right ml-3 group-hover:translate-x-2 transition-transform"></i>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {openJobs.length === 0 && (
            <div className="text-center py-40 bg-white rounded-[4rem] border-2 border-dashed border-slate-200">
               <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
                <i className="fas fa-search-dollar text-5xl text-slate-300"></i>
               </div>
               <h4 className="text-3xl font-black text-slate-800 mb-2">Silent Marketplace</h4>
               <p className="text-slate-400 text-lg font-medium">Keep your location active to see new client requests nearby.</p>
            </div>
          )}
        </div>
      ) : (
        /* My Bids Section */
        <div className="grid gap-6">
          {myBids.map(bid => {
            const job = getJobForBid(bid.jobId);
            return (
              <div key={bid.id} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl group">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                       <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                         bid.status === 'accepted' ? 'bg-emerald-500 text-white' : 
                         bid.status === 'rejected' ? 'bg-red-500 text-white' : 
                         'bg-amber-100 text-amber-600'
                       }`}>
                         Bid {bid.status}
                       </span>
                       <span className="text-slate-400 font-bold text-xs">ID: #{bid.id.slice(-4)}</span>
                    </div>
                    <h4 className="text-2xl font-black text-slate-900 mb-1">{job?.title || 'Unknown Job'}</h4>
                    <p className="text-slate-500 font-medium line-clamp-1">{job?.description}</p>
                  </div>
                  <div className="flex items-center gap-10">
                    <div className="text-right">
                      <span className="block text-[10px] font-black text-slate-400 uppercase mb-1">My Quote</span>
                      <span className="text-2xl font-black text-slate-900">৳{bid.price}</span>
                    </div>
                    <div className="h-10 w-px bg-slate-100"></div>
                    <div className="text-right">
                      <span className="block text-[10px] font-black text-slate-400 uppercase mb-1">Status</span>
                      <span className={`font-black uppercase text-xs ${
                        bid.status === 'accepted' ? 'text-emerald-600' : 'text-slate-900'
                      }`}>
                        {bid.status === 'pending' ? 'Waiting' : bid.status}
                      </span>
                    </div>
                    {bid.status === 'accepted' && job?.status === 'in-progress' && (
                       <div className="px-6 py-3 bg-emerald-50 text-emerald-600 rounded-xl font-black text-xs uppercase border border-emerald-100">
                         Job Unlocked!
                       </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          
          {myBids.length === 0 && (
             <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
               <p className="text-slate-400 font-black uppercase tracking-widest">No active bids found</p>
             </div>
          )}
        </div>
      )}
    </div>
  );
};
