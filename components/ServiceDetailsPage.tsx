
import React from 'react';
import { ServiceDetail } from '../types';

interface ServiceDetailsPageProps {
  service: ServiceDetail;
  onBack: () => void;
  onSelectMama: (mamaName: string) => void;
}

export const ServiceDetailsPage: React.FC<ServiceDetailsPageProps> = ({ service, onBack, onSelectMama }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <button 
        onClick={onBack}
        className="group flex items-center gap-3 text-slate-500 font-black uppercase tracking-widest text-xs mb-12 hover:text-indigo-600 transition-colors"
      >
        <div className="w-10 h-10 rounded-xl bg-white shadow-md flex items-center justify-center group-hover:-translate-x-1 transition-transform">
          <i className="fas fa-arrow-left"></i>
        </div>
        Back to Explorer
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 perspective-2000">
        <div className="lg:col-span-3">
          <div className="card-3d glass rounded-[3rem] p-12 border border-white/60 shadow-2xl mb-12">
            <div className="w-24 h-24 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white mb-10 shadow-xl shadow-indigo-200">
              <i className={`${service.icon} text-4xl`}></i>
            </div>
            <h1 className="text-5xl font-black text-slate-900 mb-6 tracking-tight">{service.name}</h1>
            <p className="text-slate-500 text-xl leading-relaxed mb-10">{service.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: 'Standard Duration', val: '60-90 Mins', icon: 'fa-clock' },
                { label: 'Warranty', val: '7 Days Service Warranty', icon: 'fa-shield-halved' }
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4 bg-slate-50 rounded-2xl p-5 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-indigo-600 shadow-sm"><i className={`fas ${item.icon}`}></i></div>
                  <div>
                    <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
                    <span className="font-bold text-slate-800">{item.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="sticky top-32 card-3d glass rounded-[3rem] p-10 border border-white/60 shadow-2xl">
            <div className="flex justify-between items-center mb-10">
              <span className="text-slate-500 font-black uppercase tracking-widest text-xs">Fixed Package</span>
              <div className="text-right">
                <span className="text-4xl font-black text-slate-900">৳{service.price}</span>
              </div>
            </div>

            <div className="pt-8 border-t border-slate-100">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Select Your Expert Mama</h4>
              <div className="space-y-6">
                {[
                  { name: 'Expert Mama Rahman', rating: '4.9', jobs: '120+', seed: 'mama1' },
                  { name: 'Expert Mama Kashem', rating: '4.8', jobs: '95+', seed: 'mama2' }
                ].map(mama => (
                  <div 
                    key={mama.name} 
                    onClick={() => onSelectMama(mama.name)}
                    className="flex items-center justify-between p-4 rounded-2xl border border-transparent hover:border-indigo-200 hover:bg-indigo-50/50 transition-all group cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-lg group-hover:scale-105 transition-transform">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${mama.seed}`} alt="mama" className="w-full h-full object-cover bg-white" />
                      </div>
                      <div>
                        <span className="block font-black text-slate-800 group-hover:text-indigo-600 transition-colors">{mama.name}</span>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase">
                          <i className="fas fa-star text-yellow-400"></i> {mama.rating} · {mama.jobs} Jobs
                        </div>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <i className="fas fa-plus"></i>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
