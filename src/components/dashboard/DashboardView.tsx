import React from 'react';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  Plus,
  Send,
  Target,
  TrendingUp,
} from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';
import { generateClientWhatsappUrl } from '../../utils/whatsappHelper';

export const DashboardView: React.FC = () => {
  const { clients, projects, invoices, setActiveTab, setSelectedClient, setSelectedProject } = useFreesworder();

  // Metric Calculations
  const activeProjects = projects.filter((p) => p.status === 'EM_ANDAMENTO');
  const pendingInvoices = invoices.filter((i) => i.status === 'PENDENTE');
  const pendingTotal = pendingInvoices.reduce((acc, i) => acc + i.total, 0);

  const paidThisMonth = invoices
    .filter((i) => i.status === 'PAGO')
    .reduce((acc, i) => acc + i.total, 0);

  const monthlyGoal = 15000;
  const remainingGoal = Math.max(0, monthlyGoal - paidThisMonth);

  const topProjects = projects.slice(0, 5);
  const topClients = clients.slice(0, 5);

  return (
    <div id="dashboard-view" class="space-y-6 pb-12">
      {/* Top Header Title & Action */}
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight">Dashboard</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            Bem-vindo de volta. Veja o que está acontecendo hoje em seu negócio.
          </p>
        </div>
        <button
          onClick={() => setActiveTab('projects')}
          class="inline-flex items-center justify-center space-x-2 px-4 py-2.5 bg-[#0b1c30] hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
        >
          <Plus class="w-4 h-4" />
          <span>Novo Projeto</span>
        </button>
      </div>

      {/* Row 1: KPI Summary Cards matching Stitch screenshot */}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Projetos Ativos */}
        <div class="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-3">
          <div class="flex items-center justify-between text-slate-500">
            <span class="text-[11px] font-bold tracking-wider uppercase text-slate-500">Projetos Ativos</span>
            <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Briefcase class="w-4 h-4" />
            </div>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-2xl font-bold text-slate-900">{activeProjects.length}</span>
            <span class="text-[11px] font-semibold text-emerald-600">+2 nesta semana</span>
          </div>
        </div>

        {/* Card 2: A Receber */}
        <div class="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-3">
          <div class="flex items-center justify-between text-slate-500">
            <span class="text-[11px] font-bold tracking-wider uppercase text-slate-500">A Receber</span>
            <div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock class="w-4 h-4" />
            </div>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-2xl font-bold text-slate-900">
              R$ {pendingTotal.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
            </span>
            <span class="text-[11px] font-medium text-slate-500">{pendingInvoices.length} Faturas</span>
          </div>
        </div>

        {/* Card 3: Pago (Este Mês) */}
        <div class="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-3">
          <div class="flex items-center justify-between text-slate-500">
            <span class="text-[11px] font-bold tracking-wider uppercase text-slate-500">Pago (Este Mês)</span>
            <div class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 class="w-4 h-4" />
            </div>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-2xl font-bold text-slate-900">
              R$ {paidThisMonth.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
            </span>
            <span class="text-[11px] font-semibold text-emerald-600">+15% em relação ao mês passado</span>
          </div>
        </div>

        {/* Card 4: Meta Mensal */}
        <div class="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-3">
          <div class="flex items-center justify-between text-slate-500">
            <span class="text-[11px] font-bold tracking-wider uppercase text-slate-500">Meta Mensal</span>
            <div class="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Target class="w-4 h-4" />
            </div>
          </div>
          <div class="flex items-baseline space-x-2">
            <span class="text-2xl font-bold text-slate-900">
              R$ {remainingGoal.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
            </span>
            <span class="text-[11px] font-medium text-slate-500">restante de R$ 15k</span>
          </div>
        </div>
      </div>

      {/* Row 2: Charts & TOP Lists */}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Top 5 Projetos */}
        <div class="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 class="text-sm font-bold text-slate-900">Projetos em Destaque</h3>
              <p class="text-[11px] text-slate-500">Acompanhamento dos principais prazos e valores</p>
            </div>
            <button
              onClick={() => setActiveTab('projects')}
              class="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
            >
              <span>Ver Todos</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </button>
          </div>

          <div class="divide-y divide-slate-100">
            {topProjects.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  setSelectedProject(p);
                  setActiveTab('projects');
                }}
                class="py-3.5 flex items-center justify-between hover:bg-slate-50/80 px-2 rounded-lg cursor-pointer transition-colors"
              >
                <div class="space-y-1">
                  <div class="flex items-center space-x-2">
                    <span class="text-xs font-semibold text-slate-900">{p.name}</span>
                    <span class="text-[10px] font-mono px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded-xs">
                      {p.projectCode}
                    </span>
                  </div>
                  <p class="text-[11px] text-slate-500">{p.clientName} • Entrega em {p.endDate}</p>
                </div>

                <div class="text-right space-y-1">
                  <span class="text-xs font-bold text-slate-900">
                    R$ {p.totalValue.toLocaleString('pt-BR')}
                  </span>
                  <div>
                    <span
                      class={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        p.status === 'CONCLUIDO'
                          ? 'bg-emerald-100 text-emerald-800'
                          : p.status === 'ATRASADO'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {p.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 5 Clientes */}
        <div class="lg:col-span-5 bg-white p-6 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 class="text-sm font-bold text-slate-900">Principais Clientes</h3>
              <p class="text-[11px] text-slate-500">Contratos com maior LTV acumulado</p>
            </div>
            <button
              onClick={() => setActiveTab('clients')}
              class="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
            >
              <span>Ver Todos</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </button>
          </div>

          <div class="space-y-3">
            {topClients.map((c) => (
              <div
                key={c.id}
                class="p-3 bg-slate-50/70 rounded-xl border border-slate-100 flex items-center justify-between hover:border-slate-300 transition-all"
              >
                <div class="flex items-center space-x-3">
                  <img
                    src={c.avatarUrl}
                    alt={c.name}
                    class="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <h4
                      onClick={() => {
                        setSelectedClient(c);
                        setActiveTab('clients');
                      }}
                      class="text-xs font-bold text-slate-900 hover:text-blue-600 cursor-pointer"
                    >
                      {c.name}
                    </h4>
                    <p class="text-[11px] text-slate-500">{c.contactName}</p>
                  </div>
                </div>

                <div class="flex items-center space-x-2">
                  <div class="text-right">
                    <span class="text-[10px] uppercase font-bold text-slate-400 block">LTV Total</span>
                    <span class="text-xs font-mono font-bold text-slate-900">
                      R$ {c.totalLtv.toLocaleString('pt-BR')}
                    </span>
                  </div>
                  <a
                    href={generateClientWhatsappUrl(c)}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="p-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors shadow-2xs"
                    title="Enviar WhatsApp"
                  >
                    <Send class="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Row 3: Visual Productivity Widget */}
      <div class="bg-gradient-to-r from-[#0b1c30] to-[#1a3456] p-6 rounded-xl text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="flex items-center space-x-2">
            <TrendingUp class="w-5 h-5 text-emerald-400" />
            <h3 class="text-base font-bold">Gestão de Cobranças Automática</h3>
          </div>
          <p class="text-xs text-slate-300 max-w-xl">
            Todas as faturas do Freesworder possuem cálculo de juros configurável, link dinâmico com QR Code PIX e botão direto de WhatsApp.
          </p>
        </div>

        <button
          onClick={() => setActiveTab('invoices')}
          class="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold rounded-lg shadow-sm whitespace-nowrap transition-all"
        >
          Gerar Fatura Agora
        </button>
      </div>
    </div>
  );
};
