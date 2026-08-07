import React, { useState } from 'react';
import { Bell, HelpCircle, Search, User, X } from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';

export const Header: React.FC = () => {
  const {
    settings,
    user,
    searchQuery,
    setSearchQuery,
    searchResults,
    setActiveTab,
    setSelectedClient,
    setSelectedProject,
    setSelectedInvoice,
  } = useFreesworder();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  const hasResults =
    searchResults.clients.length > 0 ||
    searchResults.projects.length > 0 ||
    searchResults.invoices.length > 0 ||
    searchResults.products.length > 0;

  return (
    <header id="header-root" class="bg-white border-b border-slate-200 h-16 sticky top-0 z-30 px-6 flex items-center justify-between shadow-xs">
      {/* Left Title / Workspace Indicator */}
      <div id="header-brand" class="flex items-center space-x-3">
        <div class="w-8 h-8 rounded-lg bg-[#0b1c30] flex items-center justify-center overflow-hidden border border-slate-700">
          <img
            src={settings.logoUrl}
            alt="Logo"
            class="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
        </div>
        <div class="hidden sm:block">
          <h1 class="text-sm font-semibold text-slate-900 leading-tight">Freesworder</h1>
          <p class="text-[11px] text-slate-500 font-medium">Portal do Administrador</p>
        </div>
      </div>

      {/* Center Search Bar */}
      <div id="header-search-container" class="relative max-w-md w-full mx-4">
        <div class="relative flex items-center">
          <Search class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            id="global-search-input"
            type="text"
            placeholder="Pesquisar no espaço de trabalho (clientes, projetos, faturas)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            class="w-full pl-10 pr-9 py-2 bg-slate-100 hover:bg-slate-100/80 focus:bg-white text-xs text-slate-800 rounded-lg border border-transparent focus:border-slate-300 focus:outline-hidden transition-all duration-150"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-md"
            >
              <X class="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Global Search Results Dropdown */}
        {searchQuery.trim() !== '' && (
          <div id="global-search-dropdown" class="absolute left-0 right-0 top-12 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50 max-h-96 overflow-y-auto p-3">
            <div class="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 text-xs text-slate-500 font-medium">
              <span>Resultados da busca</span>
              <button
                onClick={() => setSearchQuery('')}
                class="text-slate-400 hover:text-slate-600"
              >
                Fechar
              </button>
            </div>

            {!hasResults ? (
              <div class="py-6 text-center text-xs text-slate-500">
                Nenhum resultado encontrado para "{searchQuery}"
              </div>
            ) : (
              <div class="space-y-4">
                {/* Clients */}
                {searchResults.clients.length > 0 && (
                  <div>
                    <span class="text-[10px] font-bold tracking-wider uppercase text-slate-400 px-2">Clientes</span>
                    <div class="mt-1 space-y-1">
                      {searchResults.clients.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => {
                            setSelectedClient(c);
                            setActiveTab('clients');
                            setSearchQuery('');
                          }}
                          class="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-50 flex items-center justify-between text-xs"
                        >
                          <div class="font-medium text-slate-800">{c.name}</div>
                          <div class="text-[11px] text-slate-400">{c.companyName}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects */}
                {searchResults.projects.length > 0 && (
                  <div>
                    <span class="text-[10px] font-bold tracking-wider uppercase text-slate-400 px-2">Projetos</span>
                    <div class="mt-1 space-y-1">
                      {searchResults.projects.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            setSelectedProject(p);
                            setActiveTab('projects');
                            setSearchQuery('');
                          }}
                          class="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-50 flex items-center justify-between text-xs"
                        >
                          <div class="font-medium text-slate-800">{p.name}</div>
                          <div class="text-[11px] text-emerald-600 font-mono font-medium">{p.projectCode}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Invoices */}
                {searchResults.invoices.length > 0 && (
                  <div>
                    <span class="text-[10px] font-bold tracking-wider uppercase text-slate-400 px-2">Faturas</span>
                    <div class="mt-1 space-y-1">
                      {searchResults.invoices.map((i) => (
                        <button
                          key={i.id}
                          onClick={() => {
                            setSelectedInvoice(i);
                            setActiveTab('invoices');
                            setSearchQuery('');
                          }}
                          class="w-full text-left px-2 py-1.5 rounded-lg hover:bg-slate-50 flex items-center justify-between text-xs"
                        >
                          <div class="font-medium text-slate-800">{i.invoiceNumber} - {i.clientName}</div>
                          <div class="text-[11px] font-mono font-semibold text-slate-900">
                            R$ {i.total.toLocaleString('pt-BR')}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right Controls */}
      <div id="header-user-actions" class="flex items-center space-x-3">
        {/* Notifications Popover */}
        <div class="relative">
          <button
            id="notifications-button"
            onClick={() => setShowNotifications(!showNotifications)}
            class="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors duration-150"
            title="Notificações"
          >
            <Bell class="w-4 h-4" />
            <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full ring-2 ring-white"></span>
          </button>

          {showNotifications && (
            <div id="notifications-popover" class="absolute right-0 top-11 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-4 z-50 text-xs">
              <div class="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
                <span class="font-semibold text-slate-800">Notificações Recentes</span>
                <button
                  onClick={() => setShowNotifications(false)}
                  class="text-slate-400 hover:text-slate-600"
                >
                  <X class="w-3.5 h-3.5" />
                </button>
              </div>
              <div class="space-y-3">
                <div class="p-2 bg-emerald-50 rounded-lg border border-emerald-100">
                  <p class="font-medium text-emerald-900 text-[11px]">Fatura FAT-2023-088 confirmada</p>
                  <p class="text-[10px] text-emerald-700 mt-0.5">Pagamento via PIX recebido de Acme Corp (R$ 8.200,00)</p>
                </div>
                <div class="p-2 bg-amber-50 rounded-lg border border-amber-100">
                  <p class="font-medium text-amber-900 text-[11px]">Vencimento próximo</p>
                  <p class="text-[10px] text-amber-700 mt-0.5">Fatura FAT-2024-089 vence em breve (TechNova)</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Help Modal toggle */}
        <div class="relative">
          <button
            id="help-button"
            onClick={() => setShowHelp(!showHelp)}
            class="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors duration-150"
            title="Ajuda & Documentação"
          >
            <HelpCircle class="w-4 h-4" />
          </button>

          {showHelp && (
            <div id="help-popover" class="absolute right-0 top-11 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-4 z-50 text-xs">
              <div class="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
                <span class="font-semibold text-slate-800">Ajuda do Freesworder</span>
                <button onClick={() => setShowHelp(false)} class="text-slate-400 hover:text-slate-600">
                  <X class="w-3.5 h-3.5" />
                </button>
              </div>
              <p class="text-slate-600 text-[11px] leading-relaxed">
                Este é o seu Portal do Administrador. Você pode gerenciar clientes, projetos, tarefas no Kanban Scrum, gerar faturas em PDF com QR Code PIX e compartilhar links de WhatsApp com 1-clique.
              </p>
            </div>
          )}
        </div>

        {/* Divider */}
        <div class="h-5 w-px bg-slate-200"></div>

        {/* User Profile Avatar / Settings direct link */}
        <button
          id="profile-settings-button"
          onClick={() => setActiveTab('settings')}
          class="flex items-center space-x-2.5 hover:opacity-90 transition-opacity p-1 rounded-lg hover:bg-slate-100"
          title="Editar Perfil & Empresa"
        >
          <img
            src={user?.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
            alt="Avatar do Admin"
            class="w-8 h-8 rounded-full object-cover ring-2 ring-slate-200"
          />
          <span class="hidden md:block text-xs font-medium text-slate-700">
            {user?.name || 'João Silva'}
          </span>
        </button>
      </div>
    </header>
  );
};
