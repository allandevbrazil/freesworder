import React, { useState } from 'react';
import { ArrowRight, Lock, Mail, User } from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';

interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitchToLogin }) => {
  const { register } = useFreesworder();
  const [name, setName] = useState('João da Silva');
  const [email, setEmail] = useState('joao@exemplo.com.br');
  const [password, setPassword] = useState('12345678');
  const [confirmPassword, setConfirmPassword] = useState('12345678');
  const [agreedTerms, setAgreedTerms] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('As senhas não coincidem!');
      return;
    }
    register(name, email);
  };

  return (
    <div id="register-card" class="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-200 max-w-md w-full">
      <div class="mb-6">
        <h2 class="text-2xl font-bold text-slate-900 tracking-tight">Crie sua conta</h2>
        <p class="text-xs text-slate-500 mt-1">Comece a gerenciar seu trabalho de forma eficiente.</p>
      </div>

      <form onSubmit={handleSubmit} class="space-y-4">
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">
            Nome Completo
          </label>
          <div class="relative">
            <User class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="João da Silva"
              class="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800 focus:outline-hidden transition-all"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">
            E-mail
          </label>
          <div class="relative">
            <Mail class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="joao@exemplo.com.br"
              class="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800 focus:outline-hidden transition-all"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">
            Senha
          </label>
          <div class="relative">
            <Lock class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              class="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800 focus:outline-hidden transition-all"
            />
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">
            Confirme a Senha
          </label>
          <div class="relative">
            <Lock class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              class="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800 focus:outline-hidden transition-all"
            />
          </div>
        </div>

        <div class="flex items-start">
          <input
            type="checkbox"
            id="terms"
            required
            checked={agreedTerms}
            onChange={(e) => setAgreedTerms(e.target.checked)}
            class="w-4 h-4 text-slate-900 border-slate-300 rounded-sm mt-0.5 focus:ring-slate-800"
          />
          <label htmlFor="terms" class="ml-2 text-[11px] text-slate-600 leading-tight">
            Eu concordo com os Termos de Serviço e a Política de Privacidade.
          </label>
        </div>

        <button
          type="submit"
          class="w-full py-3 px-4 bg-[#0b1c30] hover:bg-slate-800 text-white text-xs font-bold rounded-lg flex items-center justify-center space-x-2 transition-all shadow-md mt-2"
        >
          <span>Criar Conta</span>
          <ArrowRight class="w-4 h-4" />
        </button>
      </form>

      <div class="mt-6 pt-4 border-t border-slate-100 text-center">
        <p class="text-xs text-slate-500">
          Já possui uma conta?{' '}
          <button onClick={onSwitchToLogin} class="text-blue-600 hover:text-blue-800 font-semibold">
            Fazer Login
          </button>
        </p>
      </div>
    </div>
  );
};
