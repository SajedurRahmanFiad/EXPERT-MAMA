
import React from 'react';
import { UserRole, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
  onHeroClick: () => void;
  currentView: string;
  setView: (view: any) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, onLoginClick, onLogout, onHeroClick, currentView, setView }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="sticky top-0 z-50 glass border-b border-white/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => setView('home')}
            >
              <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-xl shadow-indigo-200 group-hover:rotate-6 transition-transform duration-300 border-2 border-white bg-indigo-600 flex items-center justify-center">
                <i className="fas fa-house-chimney text-white text-xl"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-black bg-gradient-to-br from-indigo-700 via-indigo-600 to-violet-600 bg-clip-text text-transparent leading-none">
                  Expert Mama
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                  সমস্যা আপনার, সমাধান মামার
                </span>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-8 text-gray-600 font-bold uppercase tracking-widest text-[10px]">
              <button onClick={() => setView('home')} className={`hover:text-indigo-600 transition-colors ${currentView === 'home' ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}>Services</button>
              
              {user && (
                <button 
                  onClick={() => setView('dashboard')} 
                  className={`hover:text-indigo-600 transition-colors ${currentView === 'dashboard' ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}
                >
                  Dashboard
                </button>
              )}

              {user?.role === UserRole.CUSTOMER && (
                <button onClick={onHeroClick} className={`hover:text-indigo-600 transition-colors ${currentView === 'subscriptions' ? 'text-indigo-600 border-b-2 border-indigo-600' : ''}`}>Subscription</button>
              )}
              
              <a href="#" className="hover:text-indigo-600 transition-colors">Safety</a>
            </div>

            <div className="flex items-center gap-4">
              {!user ? (
                <button 
                  onClick={onLoginClick}
                  className="btn-3d btn-3d-indigo text-white px-8 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest"
                >
                  Login / Join
                </button>
              ) : (
                <div className="flex items-center gap-4">
                  {user.role === UserRole.CUSTOMER && (
                    <button 
                      onClick={onHeroClick}
                      className="hidden md:flex btn-3d bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2.5 rounded-xl font-black text-[10px] items-center gap-2 shadow-orange-200 uppercase tracking-widest"
                    >
                      <i className="fas fa-crown"></i>
                      Hero Plan
                    </button>
                  )}

                  <div className="h-8 w-px bg-gray-200 mx-2"></div>

                  <div className="flex items-center gap-3">
                    <div 
                      className="hidden md:flex flex-col items-end cursor-pointer"
                      onClick={() => setView('profile')}
                    >
                      <span className="text-xs font-black text-slate-900 leading-none mb-1">{user.name}</span>
                      <span className="text-[8px] font-bold text-indigo-600 uppercase tracking-widest">
                        {user.role === UserRole.MAMA ? 'Official Mama' : 'Verified Hero'}
                      </span>
                    </div>
                    <div 
                      onClick={() => setView('profile')}
                      className="w-10 h-10 rounded-2xl bg-indigo-100 border-2 border-white overflow-hidden shadow-md cursor-pointer hover:scale-110 transition-transform ring-2 ring-transparent hover:ring-indigo-200"
                    >
                      <img src={user.avatar} alt="avatar" />
                    </div>
                    <button 
                      onClick={onLogout}
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
                      title="Logout"
                    >
                      <i className="fas fa-sign-out-alt"></i>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 py-16 text-slate-400">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg border-2 border-slate-700 bg-indigo-600 flex items-center justify-center">
                   <i className="fas fa-house-chimney text-white"></i>
                </div>
                <div>
                   <span className="text-2xl font-black text-white block">Expert Mama</span>
                   <span className="text-xs font-bold text-indigo-400">সমস্যা আপনার, সমাধান মামার</span>
                </div>
              </div>
              <p className="max-w-sm mb-8 text-slate-400 leading-relaxed">
                Empowering households across Bangladesh with verified experts and transparent, instant home services.
              </p>
              <div className="flex gap-4">
                {['facebook', 'twitter', 'instagram', 'linkedin'].map(social => (
                  <a key={social} href="#" className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all">
                    <i className={`fab fa-${social}`}></i>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Services</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Cleaning</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Electrical</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Plumbing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pest Control</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Company</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-[10px] font-bold uppercase tracking-widest">
            <p>© 2024 Expert Mama Platforms Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
