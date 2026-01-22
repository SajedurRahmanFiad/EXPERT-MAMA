
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface ProfilePageProps {
  user: User;
  onUpdate: (updatedUser: User) => void;
  onBack: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ user, onUpdate, onBack }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone || '',
    bio: user.bio || '',
    avatarSeed: user.email.split('@')[0]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      ...user,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      bio: formData.bio,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.avatarSeed}`
    });
    alert('Profile updated successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center gap-2 text-slate-400 font-black uppercase text-[10px] tracking-widest hover:text-indigo-600 transition-colors"
      >
        <i className="fas fa-arrow-left"></i> Back
      </button>

      <div className="glass rounded-[3rem] p-12 md:p-16 border border-white shadow-3xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-5 rotate-12 pointer-events-none">
          <i className="fas fa-user-circle text-[15rem] text-indigo-600"></i>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 mb-16 relative z-10">
          <div className="relative group">
            <div className="w-40 h-40 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl bg-indigo-50">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.avatarSeed}`} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-indigo-600 text-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg border-4 border-white">
              <i className="fas fa-camera"></i>
            </div>
          </div>
          <div className="text-center md:text-left">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 mb-2 block">Personal Portal</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">{user.name}</h2>
            <p className="text-slate-500 font-medium">{user.role === UserRole.MAMA ? 'Official Service Provider' : 'Verified Community Hero'}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-2">Display Name</label>
              <input 
                type="text" required
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-600 transition-colors font-bold"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-2">Email Address</label>
              <input 
                type="email" required
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-600 transition-colors font-bold"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-2">Phone Number</label>
              <input 
                type="tel"
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-600 transition-colors font-bold"
                placeholder="+880 17XX XXXXXX"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-2">Avatar Style Key</label>
              <input 
                type="text"
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-600 transition-colors font-bold"
                placeholder="Unique seed for avatar generation"
                value={formData.avatarSeed}
                onChange={e => setFormData({...formData, avatarSeed: e.target.value})}
              />
              <p className="mt-1 text-[8px] font-bold text-slate-400 uppercase tracking-tighter px-2">Changing this changes your 3D digital representation</p>
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-2">Bio / Description</label>
              <textarea 
                rows={4}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-600 transition-colors font-bold"
                placeholder={user.role === UserRole.MAMA ? "Tell clients about your expertise..." : "Let us know about your household needs..."}
                value={formData.bio}
                onChange={e => setFormData({...formData, bio: e.target.value})}
              />
            </div>
          </div>

          <div className="md:col-span-2 pt-8">
            <button 
              type="submit"
              className="btn-3d btn-3d-indigo text-white w-full py-5 rounded-[2rem] font-black text-lg uppercase tracking-widest"
            >
              Update Information
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
