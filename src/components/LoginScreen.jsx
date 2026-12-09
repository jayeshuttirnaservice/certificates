import React, { useState } from 'react';
import { Lock, User, ArrowRight, ShieldCheck, Sparkles, KeyRound } from 'lucide-react';
import codedriftLogo from '../assets/codedrift.png';
import uttirnaLogo from '../assets/uttirna.png';

export default function LoginScreen({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Verification check for admin / 12345
    if (username.trim() === 'admin' && password === '12345') {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        onLoginSuccess();
      }, 400);
    } else {
      setError('Invalid credentials. Please enter ID: admin and Password: 12345');
    }
  };

  const handleFillDemo = () => {
    setUsername('admin');
    setPassword('12345');
    setError('');
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 bg-slate-950 relative overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Radial overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md">
        {/* Card */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl backdrop-blur-xl">
          
          {/* Logo Headers */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-12 px-3 py-1.5 bg-slate-950/60 rounded-xl border border-slate-800 flex items-center justify-center">
              <img src={codedriftLogo} alt="CodeDrift" className="h-8 max-w-[110px] object-contain" />
            </div>
            <span className="text-slate-600 font-bold text-xl">&bull;</span>
            <div className="h-12 px-3 py-1.5 bg-slate-950/60 rounded-xl border border-slate-800 flex items-center justify-center">
              <img src={uttirnaLogo} alt="Uttirna" className="h-8 max-w-[110px] object-contain" />
            </div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-black tracking-tight text-white flex items-center justify-center gap-2">
              Certificate Studio
              <Sparkles className="w-5 h-5 text-amber-400" />
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Authorized Portal for Issuance & Verification
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mb-6 p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2 animate-shake">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
                Administrator ID
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter ID (default: admin)"
                  required
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password (default: 12345)"
                  required
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 group cursor-pointer active:scale-[0.99]"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In to Studio</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Quick Helper */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={handleFillDemo}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700/80 text-amber-300 text-xs font-medium border border-slate-700 transition"
            >
              <KeyRound className="w-3.5 h-3.5" />
              Auto-fill default login (admin / 12345)
            </button>
            <div className="flex items-center gap-1.5 text-slate-500 text-[11px] mt-2">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Certified issuance portal &bull; CodeDrift & Uttirna</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
