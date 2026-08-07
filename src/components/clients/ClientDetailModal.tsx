import React from 'react';
import { Send, Trash2, X } from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';
import { Client } from '../../types';
import { generateClientWhatsappUrl } from '../../utils/whatsappHelper';

interface ClientDetailModalProps {
  client: Client;
  onClose: () => void;
  onEdit: (client: Client) => void;
}

export const ClientDetailModal: React.FC<ClientDetailModalProps> = ({ client, onClose, onEdit }) => {
  const { projects, invoices, deleteClient } = useFreesworder();

  const clientProjects = projects.filter((p) => p.clientId === client.id);
  const clientInvoices = invoices.filter((i) => i.clientId === client.id);

  const handleDelete = () => {
    if (confirm(`Tem certeza que deseja excluir o cliente ${client.name}?`)) {
      deleteClient(client.id);
      onClose();
    }
  };

  return (
    <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-4xl w-full my-6 overflow-hidden">
        
        {/* Top Header */}
        <div class="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div class="flex items-center space-x-3">
            <img
              src={client.avatarUrl}
              alt={client.name}
              class="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-2xs"
            />
            <div>
              <div class="flex items-center space-x-2">
                <h3 class="text-base font-bold text-slate-900">{client.name}</h3>
                <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  {client.status}
                </span>
              </div>
              <p class="text-xs text-slate-500">
                CNPJ: {client.cnpjCpf} • Cliente desde {client.createdAt}
              </p>
            </div>
          </div>

          <div class="flex items-center space-x-2">
            <a
              href={generateClientWhatsappUrl(client)}
              target="_blank"
              rel="noopener noreferrer"
              class="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold rounded-lg flex items-center space-x-1.5 shadow-2xs"
            >
              <Send class="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={handleDelete}
              class="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold rounded-lg flex items-center space-x-1 border border-red-200"
            >
              <Trash2 class="w-3.5 h-3.5" />
              <span>Excluir</span>
            </button>

            <button onClick={onClose} class="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg ml-2">
              <X class="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body Grid */}
        <div class="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 max-h-[75vh] overflow-y-auto">
          
          {/* Left Column: General Info & Address */}
          <div class="md:col-span-7 space-y-6">
            {/* Informações Gerais */}
            <div class="bg-slate-50/70 p-5 rounded-xl border border-slate-200/80 space-y-4">
              <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-1.5">
                <span>Informações Gerais</span>
              </h4>

              <div class="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span class="text-[11px] text-slate-500 block font-medium">Nome do Contato</span>
                  <p class="font-semibold text-slate-900 bg-white p-2 rounded-md border border-slate-200 mt-1">
                    {client.contactName}
                  </p>
                </div>

                <div>
                  <span class="text-[11px] text-slate-500 block font-medium">Empresa</span>
                  <p class="font-semibold text-slate-900 bg-white p-2 rounded-md border border-slate-200 mt-1">
                    {client.companyName || client.name}
                  </p>
                </div>

                <div>
                  <span class="text-[11px] text-slate-500 block font-medium">E-mail Corporativo</span>
                  <p class="font-semibold text-slate-900 bg-white p-2 rounded-md border border-slate-200 mt-1">
                    {client.email}
                  </p>
                </div>

                <div>
                  <span class="text-[11px] text-slate-500 block font-medium">Telefone / WhatsApp</span>
                  <p class="font-semibold text-slate-900 bg-white p-2 rounded-md border border-slate-200 mt-1">
                    {client.phone}
                  </p>
                </div>
              </div>
            </div>

            {/* Endereço Completo */}
            <div class="bg-slate-50/70 p-5 rounded-xl border border-slate-200/80 space-y-4">
              <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Endereço Completo
              </h4>

              <div class="grid grid-cols-3 gap-3 text-xs">
                <div>
                  <span class="text-[11px] text-slate-500 block font-medium">CEP</span>
                  <p class="font-semibold text-slate-900 bg-white p-2 rounded-md border border-slate-200 mt-1">
                    {client.address.zipCode || '01310-100'}
                  </p>
                </div>

                <div class="col-span-2">
                  <span class="text-[11px] text-slate-500 block font-medium">Logradouro</span>
                  <p class="font-semibold text-slate-900 bg-white p-2 rounded-md border border-slate-200 mt-1">
                    {client.address.street || 'Avenida Paulista'}
                  </p>
                </div>

                <div>
                  <span class="text-[11px] text-slate-500 block font-medium">Número</span>
                  <p class="font-semibold text-slate-900 bg-white p-2 rounded-md border border-slate-200 mt-1">
                    {client.address.number || '1578'}
                  </p>
                </div>

                <div>
                  <span class="text-[11px] text-slate-500 block font-medium">Complemento</span>
                  <p class="font-semibold text-slate-900 bg-white p-2 rounded-md border border-slate-200 mt-1">
                    {client.address.complement || 'Conj. 42'}
                  </p>
                </div>

                <div>
                  <span class="text-[11px] text-slate-500 block font-medium">Bairro</span>
                  <p class="font-semibold text-slate-900 bg-white p-2 rounded-md border border-slate-200 mt-1">
                    {client.address.neighborhood || 'Bela Vista'}
                  </p>
                </div>

                <div class="col-span-2">
                  <span class="text-[11px] text-slate-500 block font-medium">Cidade / Estado</span>
                  <p class="font-semibold text-slate-900 bg-white p-2 rounded-md border border-slate-200 mt-1">
                    {client.address.city || 'São Paulo'} - {client.address.state || 'SP'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Active Projects, Last Invoices & LTV */}
          <div class="md:col-span-5 space-y-6">
            
            {/* Projetos Ativos */}
            <div class="bg-slate-50/70 p-5 rounded-xl border border-slate-200/80 space-y-3">
              <div class="flex items-center justify-between">
                <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider">Projetos Ativos</h4>
                <span class="text-[11px] font-medium text-slate-500">{clientProjects.length} Projetos</span>
              </div>

              {clientProjects.length === 0 ? (
                <p class="text-xs text-slate-400 italic py-2">Nenhum projeto registrado.</p>
              ) : (
                <div class="space-y-2">
                  {clientProjects.map((p) => (
                    <div key={p.id} class="p-3 bg-white rounded-lg border border-slate-200 space-y-2">
                      <div class="flex items-center justify-between">
                        <span class="text-xs font-bold text-slate-900">{p.name}</span>
                        <span class="text-[10px] font-mono bg-slate-100 px-1.5 py-0.5 rounded-xs text-slate-600">
                          {p.projectCode}
                        </span>
                      </div>
                      <div class="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          class="bg-emerald-500 h-full rounded-full"
                          style={{ width: `${p.progressPercent}%` }}
                        ></div>
                      </div>
                      <span class="text-[10px] text-slate-500 block text-right">Entrega: {p.endDate}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Últimas Faturas */}
            <div class="bg-slate-50/70 p-5 rounded-xl border border-slate-200/80 space-y-3">
              <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider">Últimas Faturas</h4>

              {clientInvoices.length === 0 ? (
                <p class="text-xs text-slate-400 italic py-2">Nenhuma fatura encontrada.</p>
              ) : (
                <div class="space-y-2">
                  {clientInvoices.map((inv) => (
                    <div key={inv.id} class="p-2.5 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
                      <div>
                        <span class="text-xs font-bold text-slate-900 block">{inv.invoiceNumber}</span>
                        <span class="text-[10px] text-slate-500">{inv.issueDate}</span>
                      </div>
                      <div class="text-right">
                        <span class="text-xs font-bold font-mono text-slate-900 block">
                          R$ {inv.total.toLocaleString('pt-BR')}
                        </span>
                        <span
                          class={`text-[9px] font-bold px-1.5 py-0.5 rounded-xs uppercase ${
                            inv.status === 'PAGO'
                              ? 'bg-emerald-100 text-emerald-800'
                              : inv.status === 'ATRASADO'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {inv.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* LTV Total */}
            <div class="p-4 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between">
              <span class="text-xs font-bold text-emerald-900 uppercase">LTV Total Acumulado</span>
              <span class="text-lg font-extrabold font-mono text-emerald-700">
                R$ {client.totalLtv.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>

          </div>

        </div>

        {/* Modal Footer */}
        <div class="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end space-x-3">
          <button
            onClick={() => onEdit(client)}
            class="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-white"
          >
            Editar Perfil
          </button>
          <button
            onClick={onClose}
            class="px-5 py-2 bg-[#0b1c30] text-white text-xs font-bold rounded-lg shadow-xs"
          >
            Fechar
          </button>
        </div>

      </div>
    </div>
  );
};
