import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';

interface LoginFormProps {
  onSwitchToRegister: () => void;
  onSwitchToForgot: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSwitchToRegister, onSwitchToForgot }) => {
  const { login } = useFreesworder();
  const [email, setEmail] = useState('joao@freesworder.com.br');
  const [password, setPassword] = useState('12345678');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <div id="login-card" class="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-slate-200 max-w-md w-full">
      <div class="mb-8">
        <h2 class="text-2xl font-bold text-slate-900 tracking-tight">Bem-vindo de volta</h2>
        <p class="text-xs text-slate-500 mt-1">Entre no seu espaço de trabalho profissional.</p>
      </div>

      <form onSubmit={handleSubmit} class="space-y-5">
        <div>
          <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Endereço de E-mail
          </label>
          <div class="relative">
            <Mail class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              class="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800 focus:outline-hidden transition-all"
            />
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-1.5">
            <label class="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
              Senha
            </label>
            <button
              type="button"
              onClick={onSwitchToForgot}
              class="text-xs text-blue-600 hover:text-blue-800 font-medium"
            >
              Esqueceu a senha?
            </button>
          </div>
          <div class="relative">
            <Lock class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              class="w-full pl-10 pr-10 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800 focus:outline-hidden transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff class="w-4 h-4" /> : <Eye class="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div class="flex items-center">
          <input
            type="checkbox"
            id="remember"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            class="w-4 h-4 text-slate-900 border-slate-300 rounded-sm focus:ring-slate-800"
          />
          <label htmlFor="remember" class="ml-2 text-xs text-slate-600">
            Lembrar-me por 30 dias
          </label>
        </div>

        <button
          type="submit"
          class="w-full py-3 px-4 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-md transition-all duration-150"
        >
          ENTRAR
        </button>
      </form>

      <div class="mt-6 pt-6 border-t border-slate-100 text-center">
        <p class="text-xs text-slate-500">
          Não tem uma conta?{' '}
          <button onClick={onSwitchToRegister} class="text-blue-600 hover:text-blue-800 font-semibold">
            Criar Conta
          </button>
        </p>
      </div>
    </div>
  );
};
