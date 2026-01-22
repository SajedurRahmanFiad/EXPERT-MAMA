
import React from 'react';
import { User, Booking, MarketplaceJob, MarketplaceBid } from '../types';

interface CustomerDashboardProps {
  user: User;
  activeBookings: Booking[];
  marketplaceJobs: MarketplaceJob[];
  marketplaceBids: MarketplaceBid[];
  onConfirmPayment: (id: string) => void;
  onMarkComplete: (id: string) => void;
  onConfirmMarketplacePayment: (id: string) => void;
  onCompleteMarketplaceJob: (id: string) => void;
  onRaiseMarketplaceDispute: (id: string) => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ 
  user, activeBookings, marketplaceJobs, marketplaceBids,
  onConfirmPayment, onMarkComplete, onConfirmMarketplacePayment, 
  onCompleteMarketplaceJob, onRaiseMarketplaceDispute
}) => {
  
  // Mocking some dashboard-only data if missing
  const stats = {
    totalWorks: user.totalWorks || 12,
    rating: user.rating || 4.9,
    activeRequests: activeBookings.length + marketplaceJobs.filter(j => j.status === 'open' || j.status === 'in-progress').length,
    tier: user.tier || 'Super Hero',
    nextTierProgress: 65,
  };

  const reviews = [
    { id: 1, mama: 'Expert Mama Rahman', rating: 5, date: '2 days ago', text: 'Anika is a very polite customer! The workspace was clear and ready for the electrical fix.' },
    { id: 2, mama: 'Expert Mama Kashem', rating: 5, date: '1 week ago', text: 'Quick payment and great communication. Looking forward to working with her again.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      {/* Top Profile & Tier Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 shadow-xl border border-slate-100 flex flex-col md:flex-row items-center gap-10">
          <div className="relative">
            <div className="w-32 h-32 rounded-[2.5rem] bg-indigo-50 border-4 border-white shadow-2xl overflow-hidden ring-4 ring-indigo-50/50">
              <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center shadow-lg border-4 border-white">
              <i className="fas fa-check text-xs"></i>
            </div>
          </div>
          <div className="flex-grow text-center md:text-left">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 mb-2 block">Welcome Back, Hero</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">{user.name}</h2>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
               <span className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2">
                 <i className="fas fa-shield-heart text-indigo-400"></i>
                 {stats.tier}
               </span>
               <span className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-black uppercase tracking-widest">
                 Member since 2024
               </span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-10 shadow-2xl text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none rotate-12">
             <i className="fas fa-crown text-[8rem]"></i>
           </div>
           <div className="relative z-10">
              <div className="flex justify-between items-end mb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Tier Progress</span>
                <span className="text-xs font-black">65% to Galaxy Hero</span>
              </div>
              <div className="h-4 bg-white/10 rounded-full overflow-hidden mb-8 border border-white/5">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 w-[65%] rounded-full"></div>
              </div>
              <p className="text-slate-400 text-sm font-medium leading-relaxed">
                Complete 5 more high-value jobs to unlock <span className="text-white font-bold italic">Galactic Hero</span> status and 0% service fees.
              </p>
           </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Works', value: stats.totalWorks, icon: 'fa-briefcase', color: 'text-indigo-600' },
          { label: 'Global Rating', value: stats.rating, icon: 'fa-star', color: 'text-amber-500' },
          { label: 'Active Tasks', value: stats.activeRequests, icon: 'fa-bolt', color: 'text-emerald-500' },
          { label: 'Trust Score', value: '98%', icon: 'fa-shield-halved', color: 'text-blue-600' }
        ].map(stat => (
          <div key={stat.label} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl group hover:scale-105 transition-transform">
             <div className={`w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center ${stat.color} text-xl border border-slate-100 mb-6`}>
               <i className={`fas ${stat.icon}`}></i>
             </div>
             <span className="block text-3xl font-black text-slate-900 mb-1">{stat.value}</span>
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Left: Live Operations & Posts */}
        <div className="lg:col-span-3 space-y-12">
           <div>
             <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 italic">
               <i className="fas fa-satellite-dish text-indigo-600"></i>
               Live Operations
             </h3>
             {activeBookings.length === 0 && marketplaceJobs.filter(j => j.status !== 'open' && j.status !== 'completed').length === 0 ? (
               <div className="bg-slate-50 rounded-[2.5rem] p-16 text-center border-2 border-dashed border-slate-200">
                  <p className="text-slate-400 font-black uppercase text-xs tracking-widest">No active work currently tracking</p>
               </div>
             ) : (
               <div className="grid gap-6">
                  {/* Handle Fixed Bookings */}
                  {activeBookings.map(bk => (
                    <div key={bk.id} className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-xl flex items-center justify-between group">
                       <div className="flex items-center gap-6">
                         <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                           <i className="fas fa-tools text-xl"></i>
                         </div>
                         <div>
                            <h4 className="text-lg font-black text-slate-900">{bk.serviceName}</h4>
                            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-50 px-3 py-1 rounded-lg mt-2 inline-block">
                              {bk.status.replace('-', ' ')}
                            </span>
                         </div>
                       </div>
                       <div className="flex gap-2">
                         {bk.status === 'pending-payment' && (
                           <button onClick={() => onConfirmPayment(bk.id)} className="btn-3d btn-3d-indigo text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase">Confirm ৳{bk.amount}</button>
                         )}
                         {bk.status === 'in-progress' && (
                           <button onClick={() => onMarkComplete(bk.id)} className="btn-3d bg-slate-900 text-white px-6 py-2.5 rounded-xl font-black text-xs uppercase">Mark Done</button>
                         )}
                         <button className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400"><i className="fas fa-message"></i></button>
                       </div>
                    </div>
                  ))}
               </div>
             )}
           </div>

           <div>
             <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 italic">
               <i className="fas fa-receipt text-indigo-600"></i>
               Marketplace Requests
             </h3>
             <div className="grid gap-6">
               {marketplaceJobs.map(job => (
                 <div key={job.id} className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-xl relative overflow-hidden group">
                   <div className="flex justify-between items-start mb-6">
                      <div>
                        <span className="text-[9px] font-black uppercase tracking-widest text-indigo-500 bg-indigo-50 px-3 py-1 rounded-lg mb-2 inline-block">{job.category}</span>
                        <h4 className="text-xl font-black text-slate-900">{job.title}</h4>
                      </div>
                      <div className="text-right">
                         <span className="block text-lg font-black text-slate-900">৳{job.budget}</span>
                         <span className={`text-[10px] font-black uppercase ${job.status === 'open' ? 'text-amber-500' : 'text-emerald-500'}`}>{job.status}</span>
                      </div>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-400 uppercase">{marketplaceBids.filter(b => b.jobId === job.id).length} Active Bids</span>
                      <button className="text-indigo-600 font-black uppercase text-[10px] tracking-widest hover:underline">View Pipeline</button>
                   </div>
                 </div>
               ))}
               {marketplaceJobs.length === 0 && (
                 <div className="text-center py-12 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200 text-slate-400 font-bold text-xs uppercase">
                   No custom posts yet
                 </div>
               )}
             </div>
           </div>
        </div>

        {/* Right: Reviews & Reputation */}
        <div className="lg:col-span-2 space-y-12">
           <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-slate-100">
             <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3 italic">
               <i className="fas fa-heart text-red-500"></i>
               Mama Reviews
             </h3>
             <div className="space-y-8">
               {reviews.map(review => (
                 <div key={review.id} className="relative pl-8 border-l-2 border-slate-100">
                   <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-4 border-indigo-600 shadow-md"></div>
                   <div className="flex justify-between items-center mb-2">
                     <span className="font-black text-slate-900 text-sm">{review.mama}</span>
                     <span className="text-[9px] font-bold text-slate-400 uppercase">{review.date}</span>
                   </div>
                   <div className="flex gap-1 mb-3">
                     {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star text-yellow-400 text-[10px]"></i>)}
                   </div>
                   <p className="text-slate-500 text-sm font-medium leading-relaxed italic">"{review.text}"</p>
                 </div>
               ))}
             </div>
             <button className="w-full mt-10 py-4 rounded-2xl bg-slate-50 text-slate-400 font-black uppercase text-[10px] tracking-widest hover:bg-slate-100 transition-colors">
               View Reputation History
             </button>
           </div>

           <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[3rem] p-10 shadow-2xl text-white">
              <h4 className="text-xl font-black mb-6">Expert Help Hub</h4>
              <p className="text-white/70 text-sm font-medium leading-relaxed mb-8">Need priority assistance? Our Home Concierge is available 24/7 for Super Hero members.</p>
              <button className="btn-3d btn-3d-white text-indigo-600 w-full py-4 rounded-2xl font-black uppercase text-xs tracking-widest">
                Contact Concierge
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
