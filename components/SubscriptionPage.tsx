
import React from 'react';

export const SubscriptionPage: React.FC = () => {
  const plans = [
    {
      name: 'Lite Hero',
      icon: 'fa-shield-heart',
      price: '599',
      color: 'from-blue-400 to-indigo-600',
      features: [
        '2 Free Emergency Callouts',
        '10% Discount on Cleaning',
        'Standard Mama Assignment',
        'Basic Insurance'
      ]
    },
    {
      name: 'Super Hero',
      icon: 'fa-crown',
      price: '1,499',
      color: 'from-amber-400 to-orange-600',
      popular: true,
      features: [
        'Unlimited Callouts',
        '2 Free AC Master Services',
        'Priority "Gold" Mama Matching',
        'Full Household Insurance',
        'Zero Cancellation Fees'
      ]
    },
    {
      name: 'Galactic Hero',
      icon: 'fa-rocket',
      price: '2,999',
      color: 'from-indigo-600 to-fuchsia-700',
      features: [
        'Everything in Super Hero',
        'Dedicated Home Manager',
        'Monthly Health & Safety Audit',
        'Free Pest Control (2/yr)',
        'VIP Phone Support'
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-24">
      <div className="text-center mb-20">
        <span className="text-indigo-600 font-black uppercase tracking-widest text-xs mb-4 block">Membership Tiers</span>
        <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter">Become a <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent italic">Home Hero</span></h2>
        <p className="text-slate-500 text-xl max-w-2xl mx-auto font-medium">Unlock exclusive benefits, skip the queue, and protect your home with our tiered hero programs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 perspective-2000">
        {plans.map((plan) => (
          <div 
            key={plan.name} 
            className={`group relative card-3d glass rounded-[3rem] p-12 border border-white/60 shadow-2xl flex flex-col ${plan.popular ? 'scale-105 z-10' : ''}`}
          >
            {plan.popular && (
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-xl">
                Most Popular Choice
              </div>
            )}
            
            <div className={`w-24 h-24 bg-gradient-to-br ${plan.color} rounded-[2rem] flex items-center justify-center text-white mb-10 shadow-lg group-hover:rotate-12 transition-transform duration-500`}>
              <i className={`fas ${plan.icon} text-4xl`}></i>
            </div>

            <h3 className="text-3xl font-black text-slate-900 mb-2">{plan.name}</h3>
            <div className="flex items-baseline gap-2 mb-10">
              <span className="text-4xl font-black text-slate-900">৳{plan.price}</span>
              <span className="text-slate-400 font-bold uppercase text-xs">/ Month</span>
            </div>

            <div className="space-y-5 mb-12 flex-grow">
              {plan.features.map(feature => (
                <div key={feature} className="flex items-center gap-4 text-slate-600 font-bold text-sm">
                  <div className="w-6 h-6 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
                    <i className="fas fa-check text-[10px]"></i>
                  </div>
                  {feature}
                </div>
              ))}
            </div>

            <button className={`btn-3d ${plan.popular ? 'btn-3d-indigo text-white' : 'btn-3d-white text-indigo-600'} w-full py-5 rounded-[1.8rem] font-black text-lg transition-all`}>
              Choose {plan.name}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-24 text-center">
        <p className="text-slate-400 font-bold text-sm mb-8 uppercase tracking-widest">Trusted by families in</p>
        <div className="flex flex-wrap justify-center gap-12 grayscale opacity-40">
          {['Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi', 'Khulna'].map(city => (
            <span key={city} className="text-3xl font-black text-slate-900 tracking-tighter">{city}</span>
          ))}
        </div>
      </div>
    </div>
  );
};
