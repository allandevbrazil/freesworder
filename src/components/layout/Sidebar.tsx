import React from 'react';
import {
  Briefcase,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Package,
  Receipt,
  Settings,
  Users,
} from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';
import { ActiveTab } from '../../types';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, logout, settings } = useFreesworder();

  const menuItems: { id: ActiveTab; label: string; icon: React.FC<{ class?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'clients', label: 'Clientes', icon: Users },
    { id: 'projects', label: 'Projetos', icon: Briefcase },
    { id: 'invoices', label: 'Faturas', icon: Receipt },
    { id: 'products', label: 'Produtos e Serviços', icon: Package },
    { id: 'settings', label: 'Configurações', icon: Settings },
  ];

  return (
    <aside
      id="sidebar-root"
      class="w-64 bg-[#0b1c30] text-slate-300 flex flex-col justify-between shrink-0 min-h-screen select-none transition-all duration-200 z-20 shadow-lg"
    >
      <div>
        {/* Brand Logo & Header */}
        <div id="sidebar-brand" class="p-6 flex items-center space-x-3 border-b border-slate-800/80">
          <div class="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center p-1 overflow-hidden shrink-0">
            <img
              src={settings.logoUrl}
              alt="Freesworder Logo"
              class="w-full h-full object-cover rounded-md"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>
          <div>
            <h2 class="text-base font-bold text-white tracking-tight leading-none">Freesworder</h2>
            <span class="text-[10px] text-slate-400 font-medium tracking-wider uppercase">Portal Admin</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav id="sidebar-navigation" class="px-3 py-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                id={`sidebar-tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                class={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-slate-800/90 text-white font-semibold border-l-4 border-emerald-500 shadow-xs'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                }`}
              >
                <Icon class={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer Actions */}
      <div id="sidebar-footer" class="p-4 border-t border-slate-800/80 space-y-1">
        <button
          id="sidebar-help-link"
          onClick={() => setActiveTab('settings')}
          class="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors"
        >
          <HelpCircle class="w-4 h-4 text-slate-400" />
          <span>Suporte & Documentação</span>
        </button>

        <button
          id="sidebar-logout-btn"
          onClick={logout}
          class="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <LogOut class="w-4 h-4 text-slate-400 group-hover:text-red-400" />
          <span>Sair do Sistema</span>
        </button>
      </div>
    </aside>
  );
};
