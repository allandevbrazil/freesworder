import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Mail } from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';

interface ForgotPasswordFormProps {
  onSwitchToLogin: () => void;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({ onSwitchToLogin }) => {
  const { forgotPassword } = useFreesworder();
  const [email, setEmail] = useState('seu@email.com');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    forgotPassword(email);
    onSwitchToLogin();
  };

  return (
    <div id="forgot-card" class="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-200 max-w-md w-full">
      <div class="mb-6">
        <h2 class="text-2xl font-bold text-slate-900 tracking-tight">Recuperar Senha</h2>
        <p class="text-xs text-slate-500 mt-1">Insira seu e-mail para receber as instruções de redefinição.</p>
      </div>

      <form onSubmit={handleSubmit} class="space-y-5">
        <div>
          <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            E-MAIL
          </label>
          <div class="relative">
            <Mail class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              class="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800 focus:outline-hidden transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          class="w-full py-3 px-4 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-md transition-all flex items-center justify-center space-x-2"
        >
          <span>ENVIAR INSTRUÇÕES</span>
          <ArrowRight class="w-4 h-4" />
        </button>
      </form>

      <div class="mt-6 pt-6 border-t border-slate-100 text-center">
        <button
          onClick={onSwitchToLogin}
          class="text-xs text-slate-600 hover:text-slate-900 font-semibold flex items-center justify-center space-x-1.5 mx-auto uppercase tracking-wider text-[11px]"
        >
          <ArrowLeft class="w-3.5 h-3.5" />
          <span>VOLTAR AO LOGIN</span>
        </button>
      </div>
    </div>
  );
};
