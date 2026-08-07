import React, { useState } from 'react';
import {
  Clock,
  Edit2,
  Eye,
  Filter,
  Plus,
  Receipt,
  Search,
  Send,
  Trash2,
} from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';
import { Invoice } from '../../types';
import { generateInvoiceWhatsappUrl } from '../../utils/whatsappHelper';
import { InvoiceDetailView } from './InvoiceDetailView';
import { InvoiceModal } from './InvoiceModal';

export const InvoicesView: React.FC = () => {
  const { invoices, createInvoice, updateInvoice, deleteInvoice, markInvoicePaid, selectedInvoice, setSelectedInvoice } = useFreesworder();

  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);

  // Detail view mode if an invoice is selected
  if (selectedInvoice) {
    return (
      <InvoiceDetailView
        invoice={selectedInvoice}
        onBack={() => setSelectedInvoice(null)}
      />
    );
  }

  const pendingInvoices = invoices.filter((i) => i.status === 'PENDENTE');
  const paidInvoices = invoices.filter((i) => i.status === 'PAGO');
  const lateInvoices = invoices.filter((i) => i.status === 'ATRASADO');

  const pendingTotal = pendingInvoices.reduce((acc, i) => acc + i.total, 0);
  const paidTotal = paidInvoices.reduce((acc, i) => acc + i.total, 0);

  const filteredInvoices = invoices.filter((i) => {
    const matchesStatus = filterStatus === 'ALL' || i.status === filterStatus;
    const matchesQuery =
      i.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.projectName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  return (
    <div id="invoices-view" class="space-y-6 pb-12">
      {/* Top Header */}
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight">Faturas</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            Gerencie cobranças, faturas com QR Code PIX e links diretos de WhatsApp.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          class="px-4 py-2 bg-[#0b1c30] hover:bg-slate-800 text-white text-xs font-semibold rounded-lg flex items-center space-x-1.5 shadow-xs"
        >
          <Plus class="w-4 h-4" />
          <span>Gerar Nova Fatura</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span class="text-[10px] font-bold tracking-wider uppercase text-slate-400">A RECEBER</span>
          <span class="text-2xl font-extrabold text-amber-600 block font-mono">
            R$ {pendingTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
          <span class="text-[10px] text-slate-400 font-medium">{pendingInvoices.length} faturas pendentes</span>
        </div>

        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span class="text-[10px] font-bold tracking-wider uppercase text-slate-400">PAGO (ESTE MÊS)</span>
          <span class="text-2xl font-extrabold text-emerald-600 block font-mono">
            R$ {paidTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </span>
          <span class="text-[10px] text-slate-400 font-medium">{paidInvoices.length} faturas liquidadas</span>
        </div>

        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span class="text-[10px] font-bold tracking-wider uppercase text-red-400">EM ATRASO</span>
          <span class="text-2xl font-extrabold text-red-600 block font-mono">
            {lateInvoices.length}
          </span>
          <span class="text-[10px] text-slate-400 font-medium">Requer cobrança com juros</span>
        </div>
      </div>

      {/* Table & Filters */}
      <div class="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="relative w-full sm:w-56">
            <Filter class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              class="w-full pl-9 pr-8 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium"
            >
              <option value="ALL">Todas as Faturas</option>
              <option value="PENDENTE">Pendentes</option>
              <option value="PAGO">Pagas</option>
              <option value="ATRASADO">Atrasadas</option>
            </select>
          </div>

          <div class="relative w-full sm:w-72">
            <Search class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por número, cliente ou projeto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              class="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>
        </div>

        {/* Data Table */}
        <div class="overflow-x-auto rounded-lg border border-slate-200">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 border-b border-slate-200 font-bold uppercase tracking-wider text-[11px] text-slate-600">
              <tr>
                <th class="py-3 px-4">Número Fatura</th>
                <th class="py-3 px-4">Cliente / Projeto</th>
                <th class="py-3 px-4">Vencimento</th>
                <th class="py-3 px-4">Tipo</th>
                <th class="py-3 px-4">Status</th>
                <th class="py-3 px-4 text-right">Total R$</th>
                <th class="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={7} class="py-8 text-center text-slate-400">
                    Nenhuma fatura encontrada.
                  </td>
                </tr>
              ) : (
                filteredInvoices.map((inv) => (
                  <tr
                    key={inv.id}
                    onClick={() => setSelectedInvoice(inv)}
                    class="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                  >
                    <td class="py-3.5 px-4 font-mono font-bold text-slate-900 group-hover:text-blue-600">
                      {inv.invoiceNumber}
                    </td>

                    <td class="py-3.5 px-4">
                      <span class="font-semibold text-slate-900 block">{inv.clientName}</span>
                      <span class="text-[10px] text-slate-400">{inv.projectName}</span>
                    </td>

                    <td class="py-3.5 px-4 font-mono text-slate-600">{inv.dueDate}</td>

                    <td class="py-3.5 px-4">
                      <span class="text-[10px] font-mono px-2 py-0.5 bg-slate-100 rounded-xs text-slate-600">
                        {inv.billingType}
                      </span>
                    </td>

                    <td class="py-3.5 px-4">
                      <span
                        class={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
                          inv.status === 'PAGO'
                            ? 'bg-emerald-100 text-emerald-800'
                            : inv.status === 'ATRASADO'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>

                    <td class="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                      R$ {inv.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>

                    <td class="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div class="flex items-center justify-end space-x-1.5">
                        <button
                          onClick={() => setSelectedInvoice(inv)}
                          class="p-1.5 hover:bg-slate-100 text-slate-600 rounded-md"
                          title="Visualizar Fatura"
                        >
                          <Eye class="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setEditingInvoice(inv)}
                          class="p-1.5 hover:bg-slate-100 text-slate-600 rounded-md"
                          title="Editar Fatura"
                        >
                          <Edit2 class="w-3.5 h-3.5" />
                        </button>

                        <a
                          href={generateInvoiceWhatsappUrl(inv, inv.clientPhone || '+5511999999999')}
                          target="_blank"
                          rel="noopener noreferrer"
                          class="p-1.5 hover:bg-emerald-50 text-emerald-600 rounded-md"
                          title="Enviar WhatsApp"
                        >
                          <Send class="w-3.5 h-3.5" />
                        </a>

                        <button
                          onClick={() => {
                            if (confirm(`Excluir a fatura ${inv.invoiceNumber}?`)) {
                              deleteInvoice(inv.id);
                            }
                          }}
                          class="p-1.5 hover:bg-red-50 text-red-500 rounded-md"
                          title="Excluir Fatura"
                        >
                          <Trash2 class="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal New Invoice */}
      {isModalOpen && (
        <InvoiceModal
          onClose={() => setIsModalOpen(false)}
          onSave={(data) => createInvoice(data)}
        />
      )}

      {/* Modal Edit Invoice */}
      {editingInvoice && (
        <InvoiceModal
          invoice={editingInvoice}
          onClose={() => setEditingInvoice(null)}
          onSave={(data) => {
            updateInvoice(editingInvoice.id, data);
            setEditingInvoice(null);
          }}
        />
      )}
    </div>
  );
};
