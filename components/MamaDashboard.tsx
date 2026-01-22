
import React, { useState } from 'react';
import { MOCK_MAMA } from '../constants';
import { Booking, MarketplaceJob, MarketplaceBid, MamaWallet } from '../types';

interface MamaDashboardProps {
  directLeads: Booking[];
  onAcceptLead: (id: string) => void;
  activeWork: any[];
  marketplaceJobs: MarketplaceJob[];
  myBids: MarketplaceBid[];
  onPlaceBid: (jobId: string, bid: Partial<MarketplaceBid>) => void;
  mamaWallet: MamaWallet;
  onWithdraw: (amount: number) => void;
  activeJobsCount: number;
  maxCapacity: number;
  onUpgrade: () => void;
  isPremium: boolean;
}

export const MamaDashboard: React.FC<MamaDashboardProps> = ({ 
  directLeads, onAcceptLead, activeWork, marketplaceJobs, myBids, onPlaceBid, 
  mamaWallet, onWithdraw, activeJobsCount, maxCapacity, onUpgrade, isPremium 
}) => {
  const [activeTab, setActiveTab] = useState<'leads' | 'active' | 'market' | 'wallet'>('leads');
  const [biddingJobId, setBiddingJobId] = useState<string | null>(null);
  const [withdrawAmount, setWithdrawAmount] = useState(0);

  const [bidForm, setBidForm] = useState({ price: 0, eta: '', note: '' });

  const renderTabContent = () => {
    switch (activeTab) {
      case 'leads':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-slate-900">Direct Requests Nearby</h3>
            {directLeads.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center border-2 border-dashed border-gray-100">
                <i className="fas fa-satellite-dish text-4xl text-gray-200 mb-4"></i>
                <p className="text-gray-400 font-bold uppercase text-xs">No simple leads currently available</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {directLeads.map(lead => (
                  <div key={lead.id} className="bg-white rounded-3xl p-8 shadow-xl border border-gray-50 flex items-center justify-between group">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shadow-inner group-hover:scale-110 transition-transform">
                        <i className="fas fa-bolt text-2xl"></i>
                      </div>
                      <div>
                        <h4 className="text-xl font-black text-slate-900">{lead.serviceName}</h4>
                        <div className="flex gap-4 mt-1">
                          <span className="bg-emerald-100 text-emerald-700 text-[10px] px-3 py-1 rounded-lg font-black uppercase">৳{lead.amount}</span>
                          <span className="text-slate-400 font-bold text-xs"><i className="fas fa-map-marker-alt mr-1"></i> {lead.location}</span>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => onAcceptLead(lead.id)}
                      className="btn-3d btn-3d-indigo text-white px-8 py-3 rounded-xl font-black text-xs uppercase"
                    >
                      Accept Lead
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'active':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-slate-900">My Active Work</h3>
            {activeWork.length === 0 ? (
              <div className="bg-white rounded-3xl p-16 text-center border-2 border-dashed border-gray-100">
                <p className="text-gray-400 font-bold uppercase text-xs">No jobs currently in progress</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {activeWork.map(work => (
                  <div key={work.id} className="bg-white rounded-3xl p-8 shadow-xl border border-indigo-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase ${work.status === 'disputed' ? 'bg-red-500 text-white' : 'bg-indigo-500 text-white'}`}>
                          {work.status}
                        </span>
                        <span className="text-slate-400 font-bold text-xs uppercase">{work.workflowType || 'MARKETPLACE'}</span>
                      </div>
                      <h4 className="text-xl font-black text-slate-900">{work.serviceName || work.title}</h4>
                      {work.unlockedContact && (
                        <div className="mt-3 flex gap-6">
                           <div className="flex flex-col">
                             <span className="text-[10px] font-bold text-slate-400 uppercase">Contact</span>
                             <span className="font-black text-indigo-600">{work.unlockedContact.phone}</span>
                           </div>
                           <div className="flex flex-col">
                             <span className="text-[10px] font-bold text-slate-400 uppercase">Address</span>
                             <span className="font-black text-slate-700">{work.unlockedContact.address}</span>
                           </div>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                       <button className="btn-3d btn-3d-white px-6 py-3 rounded-xl font-black text-xs uppercase text-indigo-600">
                         <i className="fas fa-comment mr-2"></i> Chat
                       </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case 'market':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-8">
               <h3 className="text-2xl font-black text-slate-900">Custom Requests Feed</h3>
               <div className="flex bg-slate-100 p-1.5 rounded-2xl">
                 <button className="px-6 py-2 bg-white rounded-xl shadow-sm text-xs font-black text-indigo-600 uppercase">Live Feed</button>
                 <button className="px-6 py-2 text-xs font-black text-slate-400 uppercase">Applied ({myBids.length})</button>
               </div>
            </div>
            <div className="grid gap-6">
              {marketplaceJobs.filter(j => j.status === 'open').map(job => (
                <div key={job.id} className="card-3d glass rounded-[2.5rem] p-8 border border-white shadow-xl">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                       <span className="bg-indigo-100 text-indigo-700 text-[9px] px-3 py-1 rounded-lg font-black uppercase mb-2 inline-block">{job.category}</span>
                       <h4 className="text-2xl font-black text-slate-900">{job.title}</h4>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] font-black text-slate-400 uppercase">Client Budget</span>
                      <span className="text-2xl font-black text-indigo-600">৳{job.budget}</span>
                    </div>
                  </div>
                  <p className="text-slate-500 font-medium mb-8 line-clamp-2">{job.description}</p>
                  
                  {biddingJobId === job.id ? (
                    <form onSubmit={(e) => { e.preventDefault(); onPlaceBid(job.id, bidForm); setBiddingJobId(null); }} className="bg-slate-900 rounded-[2rem] p-8 text-white space-y-4 animate-in zoom-in duration-300">
                       <div className="grid grid-cols-2 gap-4">
                         <input type="number" placeholder="Price (৳)" className="bg-white/10 rounded-xl px-4 py-3 outline-none" onChange={e => setBidForm({...bidForm, price: parseInt(e.target.value)})} />
                         <input type="text" placeholder="ETA (e.g. 1h)" className="bg-white/10 rounded-xl px-4 py-3 outline-none" onChange={e => setBidForm({...bidForm, eta: e.target.value})} />
                       </div>
                       <textarea placeholder="Message to client..." className="w-full bg-white/10 rounded-xl px-4 py-3 outline-none" onChange={e => setBidForm({...bidForm, note: e.target.value})} />
                       <div className="flex gap-2">
                         <button type="button" onClick={() => setBiddingJobId(null)} className="flex-grow py-3 rounded-xl border border-white/10">Cancel</button>
                         <button type="submit" className="flex-grow btn-3d btn-3d-indigo text-white py-3 rounded-xl">Send Bid</button>
                       </div>
                    </form>
                  ) : (
                    <button 
                      onClick={() => setBiddingJobId(job.id)}
                      className="btn-3d btn-3d-indigo text-white w-full py-4 rounded-2xl font-black uppercase tracking-widest text-sm"
                    >
                      Place Best Bid
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      case 'wallet':
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden group shadow-2xl">
                 <div className="absolute top-0 right-0 p-10 opacity-10"><i className="fas fa-wallet text-9xl"></i></div>
                 <h4 className="text-lg font-bold text-slate-400 uppercase tracking-widest mb-2 relative z-10">Total Balance</h4>
                 <div className="text-6xl font-black mb-8 relative z-10">৳{mamaWallet.balance.toLocaleString()}</div>
                 <div className="flex gap-4 relative z-10">
                   <input 
                     type="number" 
                     placeholder="Amount to withdraw" 
                     className="bg-white/10 rounded-xl px-4 py-3 outline-none border border-white/10 flex-grow"
                     onChange={e => setWithdrawAmount(parseInt(e.target.value))}
                   />
                   <button 
                     onClick={() => onWithdraw(withdrawAmount)}
                     className="btn-3d btn-3d-white text-slate-900 px-8 rounded-xl font-black text-sm uppercase"
                   >
                     Withdraw
                   </button>
                 </div>
               </div>
               <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl flex flex-col justify-between">
                 <div>
                   <h4 className="text-lg font-bold text-slate-400 uppercase tracking-widest mb-2">Withdrawn to Date</h4>
                   <div className="text-5xl font-black text-slate-900">৳{mamaWallet.totalWithdrawn.toLocaleString()}</div>
                 </div>
                 <div className="pt-8 border-t border-slate-50 flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500 uppercase">Payout Mode</span>
                    <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-xl text-xs font-black uppercase">Mobile Wallet (bKash/Nagad)</span>
                 </div>
               </div>
            </div>
            
            <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-xl">
               <h4 className="text-xl font-black text-slate-900 mb-8">Recent Transactions</h4>
               <div className="space-y-4">
                 {mamaWallet.transactions.map(tx => (
                   <div key={tx.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                     <div className="flex items-center gap-4">
                       <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.type === 'credit' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                         <i className={`fas fa-arrow-${tx.type === 'credit' ? 'down' : 'up'}`}></i>
                       </div>
                       <div>
                         <span className="block font-bold text-slate-900">{tx.description}</span>
                         <span className="text-[10px] font-medium text-slate-400 uppercase">{new Date(tx.date).toLocaleDateString()}</span>
                       </div>
                     </div>
                     <span className={`text-lg font-black ${tx.type === 'credit' ? 'text-emerald-600' : 'text-red-600'}`}>
                       {tx.type === 'credit' ? '+' : '-'} ৳{tx.amount}
                     </span>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-12">
      {/* Top Profile & Capacity Bar */}
      <div className="flex flex-col lg:flex-row gap-8 items-center bg-white p-8 rounded-[3rem] shadow-xl border border-slate-100">
         <div className="relative shrink-0">
           <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Solaiman" alt="Mama" className="w-28 h-28 rounded-[2rem] object-cover bg-indigo-50 shadow-inner" />
           {isPremium && (
             <div className="absolute -top-3 -right-3 bg-amber-400 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
               <i className="fas fa-crown text-sm"></i>
             </div>
           )}
         </div>
         <div className="flex-grow text-center lg:text-left">
           <h2 className="text-3xl font-black text-slate-900 mb-1">{MOCK_MAMA.name}</h2>
           <div className="flex flex-wrap justify-center lg:justify-start gap-4 items-center">
             <span className="flex items-center gap-2 text-xs font-bold text-indigo-500 uppercase tracking-widest bg-indigo-50 px-3 py-1.5 rounded-xl">
               <i className="fas fa-star text-yellow-400"></i> 4.9 Rating
             </span>
             <span className="text-slate-400 font-bold text-xs uppercase">• {MOCK_MAMA.completedJobs} Jobs Completed</span>
           </div>
         </div>
         <div className="w-full lg:w-auto flex flex-col items-center lg:items-end gap-3">
           <div className="w-full lg:w-64">
             <div className="flex justify-between items-end mb-2">
               <span className="text-[10px] font-black text-slate-400 uppercase">Work Capacity</span>
               <span className="text-xs font-black text-slate-900">{activeJobsCount} / {maxCapacity} Jobs</span>
             </div>
             <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200 shadow-inner">
               <div 
                 className={`h-full transition-all duration-1000 rounded-full ${activeJobsCount >= maxCapacity ? 'bg-red-500' : 'bg-indigo-600'}`} 
                 style={{ width: `${(activeJobsCount / maxCapacity) * 100}%` }}
               ></div>
             </div>
           </div>
           {!isPremium && (
             <button onClick={onUpgrade} className="text-xs font-black text-indigo-600 uppercase hover:underline tracking-widest">
               Upgrade for higher limit
             </button>
           )}
         </div>
      </div>

      {/* Main Navigation */}
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
        {[
          { id: 'leads', icon: 'fa-satellite', label: 'Simple Leads', count: directLeads.length },
          { id: 'market', icon: 'fa-globe', label: 'Marketplace', count: marketplaceJobs.filter(j => j.status === 'open').length },
          { id: 'active', icon: 'fa-briefcase', label: 'My Active Jobs', count: activeWork.length },
          { id: 'wallet', icon: 'fa-wallet', label: 'Earnings & Wallet', count: null }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`btn-3d px-8 py-4 rounded-[1.8rem] font-black text-xs uppercase tracking-widest transition-all flex items-center gap-3 whitespace-nowrap ${
              activeTab === tab.id ? 'bg-indigo-600 text-white shadow-indigo-200' : 'bg-white text-slate-500'
            }`}
          >
            <i className={`fas ${tab.icon}`}></i>
            {tab.label}
            {tab.count !== null && tab.count > 0 && (
              <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] ${activeTab === tab.id ? 'bg-white/20' : 'bg-indigo-50 text-indigo-600'}`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Dynamic Content Area */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {renderTabContent()}
      </div>
    </div>
  );
};
