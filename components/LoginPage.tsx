
import React, { useState } from 'react';
import { UserRole, User } from '../types';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
  onBack: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onBack }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState<UserRole>(UserRole.CUSTOMER);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock successful login/registration
    const mockUser: User = {
      id: 'u_' + Math.random().toString(36).substr(2, 9),
      name: formData.name || (formData.email.split('@')[0]),
      email: formData.email,
      role: role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.email}`
    };
    onLoginSuccess(mockUser);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6 bg-slate-50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-indigo-100 rounded-full blur-[100px] opacity-50"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-violet-100 rounded-full blur-[100px] opacity-50"></div>

      <div className="relative z-10 w-full max-w-xl">
        <button 
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-slate-400 font-bold uppercase text-[10px] tracking-widest hover:text-indigo-600 transition-colors"
        >
          <i className="fas fa-arrow-left"></i> Back to Home
        </button>

        <div className="glass rounded-[3rem] p-12 md:p-16 border border-white shadow-3xl">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-indigo-100">
              <i className={`fas ${isRegister ? 'fa-user-plus' : 'fa-lock'} text-2xl`}></i>
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-2">
              {isRegister ? 'Join the Hero Network' : 'Welcome Back'}
            </h2>
            <p className="text-slate-500 font-medium">Expert Mama — High quality home services.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {isRegister && (
              <>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  <button 
                    type="button"
                    onClick={() => setRole(UserRole.CUSTOMER)}
                    className={`py-4 rounded-2xl font-black text-xs uppercase tracking-widest border-2 transition-all ${role === UserRole.CUSTOMER ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg' : 'bg-white text-slate-400 border-slate-100'}`}
                  >
                    I need help
                  </button>
                  <button 
                    type="button"
                    onClick={() => setRole(UserRole.MAMA)}
                    className={`py-4 rounded-2xl font-black text-xs uppercase tracking-widest border-2 transition-all ${role === UserRole.MAMA ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg' : 'bg-white text-slate-400 border-slate-100'}`}
                  >
                    I am a Mama
                  </button>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-2">Full Name</label>
                  <input 
                    type="text" required
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-600 transition-colors font-bold"
                    placeholder="e.g. Anika Rahman"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-2">Email Address</label>
              <input 
                type="email" required
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-600 transition-colors font-bold"
                placeholder="hello@example.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 px-2">Password</label>
              <input 
                type="password" required
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-indigo-600 transition-colors font-bold"
                placeholder="••••••••"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              className="btn-3d btn-3d-indigo text-white w-full py-5 rounded-2xl font-black text-lg uppercase tracking-widest mt-6"
            >
              {isRegister ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="mt-10 text-center">
            <button 
              onClick={() => setIsRegister(!isRegister)}
              className="text-xs font-bold text-slate-400 hover:text-indigo-600 transition-colors"
            >
              {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Create one"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
