import React, { useState } from 'react';
import { Building2, Save, ShieldCheck, User } from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';

export const SettingsView: React.FC = () => {
  const { user, updateUserProfile, settings, updateSettings } = useFreesworder();

  const [activeTab, setActiveTab] = useState<'profile' | 'company' | 'billing'>('profile');

  // User profile state
  const [userName, setUserName] = useState(user?.name || '');
  const [userEmail, setUserEmail] = useState(user?.email || '');
  const [userAvatar, setUserAvatar] = useState(user?.avatarUrl || '');
  const [userRole, setUserRole] = useState(user?.role || 'Lead Product Designer & Freelancer');

  // Business settings state
  const [companyName, setCompanyName] = useState(settings.companyName || 'Freesworder Design & Dev');
  const [cnpjCpf, setCnpjCpf] = useState(settings.cnpjCpf || '12.345.678/0001-90');
  const [tagline, setTagline] = useState(settings.tagline || 'Soluções Digitais para Freelancers');
  const [logoUrl, setLogoUrl] = useState(settings.logoUrl || '');
  const [contactEmail, setContactEmail] = useState(settings.contactEmail || '');
  const [contactPhone, setContactPhone] = useState(settings.contactPhone || '');

  // Billing settings state
  const [lateRate, setLateRate] = useState(settings.defaultLateInterestRate || 1.5);
  const [discount, setDiscount] = useState(settings.defaultDiscount || 0);
  const [street, setStreet] = useState(settings.legalAddress?.street || 'Avenida Paulista');
  const [number, setNumber] = useState(settings.legalAddress?.number || '1000');
  const [city, setCity] = useState(settings.legalAddress?.city || 'São Paulo');
  const [state, setState] = useState(settings.legalAddress?.state || 'SP');
  const [zipCode, setZipCode] = useState(settings.legalAddress?.zipCode || '01310-100');

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveAll = (e: React.FormEvent) => {
    e.preventDefault();

    updateUserProfile({
      name: userName,
      email: userEmail,
      avatarUrl: userAvatar,
      role: userRole,
    });

    updateSettings({
      companyName,
      cnpjCpf,
      tagline,
      logoUrl,
      contactEmail,
      contactPhone,
      defaultLateInterestRate: lateRate,
      defaultDiscount: discount,
      legalAddress: {
        street,
        number,
        complement: 'Conj. 42',
        neighborhood: 'Bela Vista',
        city,
        state,
        zipCode,
      },
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div id="settings-view" class="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Top Header */}
      <div>
        <h2 class="text-2xl font-bold text-slate-900 tracking-tight">Configurações do Sistema</h2>
        <p class="text-xs text-slate-500 mt-0.5">
          Gerencie seu perfil de administrador, dados fiscais da empresa e parâmetros de faturamento PIX.
        </p>
      </div>

      {/* Tabs Row */}
      <div class="flex border-b border-slate-200 space-x-6 text-xs font-semibold text-slate-500">
        <button
          onClick={() => setActiveTab('profile')}
          class={`pb-3 flex items-center space-x-2 transition-colors ${
            activeTab === 'profile'
              ? 'border-b-2 border-slate-900 text-slate-900 font-bold'
              : 'hover:text-slate-800'
          }`}
        >
          <User class="w-4 h-4" />
          <span>Perfil do Administrador</span>
        </button>

        <button
          onClick={() => setActiveTab('company')}
          class={`pb-3 flex items-center space-x-2 transition-colors ${
            activeTab === 'company'
              ? 'border-b-2 border-slate-900 text-slate-900 font-bold'
              : 'hover:text-slate-800'
          }`}
        >
          <Building2 class="w-4 h-4" />
          <span>Dados da Empresa & Marca</span>
        </button>

        <button
          onClick={() => setActiveTab('billing')}
          class={`pb-3 flex items-center space-x-2 transition-colors ${
            activeTab === 'billing'
              ? 'border-b-2 border-slate-900 text-slate-900 font-bold'
              : 'hover:text-slate-800'
          }`}
        >
          <ShieldCheck class="w-4 h-4" />
          <span>Faturamento & Parâmetros</span>
        </button>
      </div>

      {/* Form Container */}
      <form onSubmit={handleSaveAll} class="bg-white p-6 md:p-8 rounded-2xl border border-slate-200/90 shadow-xs space-y-6">
        
        {/* Tab 1: Profile */}
        {activeTab === 'profile' && (
          <div class="space-y-4">
            <h3 class="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">
              Informações Pessoais
            </h3>

            <div class="flex items-center space-x-4 pb-4">
              <img
                src={userAvatar}
                alt="Avatar"
                class="w-16 h-16 rounded-full object-cover border-2 border-slate-200 shadow-xs"
              />
              <div class="space-y-1">
                <label class="block text-xs font-semibold text-slate-700">URL da Foto de Perfil</label>
                <input
                  type="text"
                  value={userAvatar}
                  onChange={(e) => setUserAvatar(e.target.value)}
                  class="w-80 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Nome Completo *</label>
                <input
                  type="text"
                  required
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">E-mail de Acesso *</label>
                <input
                  type="email"
                  required
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div class="md:col-span-2">
                <label class="block text-xs font-semibold text-slate-700 mb-1">Cargo / Especialidade</label>
                <input
                  type="text"
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Company */}
        {activeTab === 'company' && (
          <div class="space-y-4">
            <h3 class="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">
              Dados Cadastrais da Empresa
            </h3>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Nome Fantasia *</label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">CNPJ / CPF *</label>
                <input
                  type="text"
                  required
                  value={cnpjCpf}
                  onChange={(e) => setCnpjCpf(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">E-mail Comercial / Financeiro</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Telefone Comercial</label>
                <input
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div class="md:col-span-2">
                <label class="block text-xs font-semibold text-slate-700 mb-1">Slogan / Tagline no Cabeçalho</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div class="md:col-span-2">
                <label class="block text-xs font-semibold text-slate-700 mb-1">URL da Logomarca (PNG/SVG)</label>
                <input
                  type="text"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Billing & Address */}
        {activeTab === 'billing' && (
          <div class="space-y-4">
            <h3 class="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">
              Parâmetros Padrão para Faturas PDF e PIX
            </h3>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Juros por Atraso (% ao Mês)</label>
                <input
                  type="number"
                  step="0.1"
                  value={lateRate}
                  onChange={(e) => setLateRate(Number(e.target.value))}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Desconto Padrão (R$)</label>
                <input
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
            </div>

            <h4 class="text-xs font-bold text-slate-900 pt-3 border-t border-slate-100">
              Endereço Fiscal para Impressão
            </h4>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label class="block text-[11px] text-slate-600 mb-1">CEP</label>
                <input
                  type="text"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div class="md:col-span-2">
                <label class="block text-[11px] text-slate-600 mb-1">Logradouro / Rua</label>
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-[11px] text-slate-600 mb-1">Número</label>
                <input
                  type="text"
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-[11px] text-slate-600 mb-1">Cidade</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-[11px] text-slate-600 mb-1">Estado (UF)</label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Save Bar */}
        <div class="pt-6 border-t border-slate-100 flex items-center justify-between">
          <div>
            {savedSuccess && (
              <span class="text-xs font-bold text-emerald-600 animate-fade-in">
                ✓ Alterações salvas com sucesso!
              </span>
            )}
          </div>

          <button
            type="submit"
            class="px-6 py-2.5 bg-[#0b1c30] hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-sm flex items-center space-x-2"
          >
            <Save class="w-4 h-4" />
            <span>Salvar Configurações</span>
          </button>
        </div>

      </form>
    </div>
  );
};
