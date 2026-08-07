import React, { useState } from 'react';
import { ForgotPasswordForm } from './ForgotPasswordForm';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

export const AuthLayout: React.FC = () => {
  const [view, setView] = useState<'login' | 'register' | 'forgot'>('login');

  return (
    <div class="min-h-screen bg-[#f8f9ff] flex items-center justify-center p-4 md:p-8">
      <div class="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[620px] border border-slate-200">
        
        {/* Left Side Hero Panel - Brand identity matching Stitch screen */}
        <div class="md:col-span-5 bg-[#0b1c30] p-8 md:p-12 flex flex-col justify-between text-white relative overflow-hidden">
          {/* Subtle gradient overlay */}
          <div class="absolute inset-0 bg-gradient-to-br from-[#0b1c30] via-[#132640] to-[#081524] opacity-90"></div>
          
          <div class="relative z-10 space-y-6">
            {/* Logo Badge */}
            <div class="w-12 h-12 bg-white p-2 rounded-xl shadow-md flex items-center justify-center">
              <span class="font-bold text-[#0b1c30] text-xl">FS</span>
            </div>

            <div class="space-y-3 pt-6">
              <h1 class="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
                Domine sua Arte.
              </h1>
              <p class="text-slate-300 text-xs md:text-sm leading-relaxed font-light">
                O espaço de trabalho profissional para freelancers de alto rendimento. Foco no que importa, nós cuidamos do resto.
              </p>
            </div>
          </div>

          {/* Decorative network nodes art */}
          <div class="relative z-10 pt-12">
            <div class="w-full h-44 rounded-xl bg-slate-900/60 border border-slate-700/50 p-4 flex items-center justify-center overflow-hidden">
              <div class="relative w-full h-full flex items-center justify-center">
                <div class="w-24 h-24 rounded-full border border-emerald-500/40 animate-pulse flex items-center justify-center">
                  <div class="w-16 h-16 rounded-full border border-blue-500/50 flex items-center justify-center">
                    <div class="w-8 h-8 rounded-full bg-emerald-400/80 shadow-lg shadow-emerald-500/50"></div>
                  </div>
                </div>
                <span class="absolute text-[10px] font-mono text-emerald-400 bg-slate-900/80 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  Freesworder v2.4
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side Form View */}
        <div class="md:col-span-7 p-6 md:p-12 flex items-center justify-center bg-white">
          {view === 'login' && (
            <LoginForm
              onSwitchToRegister={() => setView('register')}
              onSwitchToForgot={() => setView('forgot')}
            />
          )}
          {view === 'register' && (
            <RegisterForm onSwitchToLogin={() => setView('login')} />
          )}
          {view === 'forgot' && (
            <ForgotPasswordForm onSwitchToLogin={() => setView('login')} />
          )}
        </div>

      </div>
    </div>
  );
};
