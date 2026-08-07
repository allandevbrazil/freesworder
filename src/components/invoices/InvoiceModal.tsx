import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';
import { BillingType, Invoice, InvoiceItem } from '../../types';

interface InvoiceModalProps {
  invoice?: Invoice;
  onClose: () => void;
  onSave: (data: any) => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ invoice, onClose, onSave }) => {
  const { clients, projects, products, settings } = useFreesworder();

  const [clientId, setClientId] = useState(invoice?.clientId || clients[0]?.id || '');
  const [projectId, setProjectId] = useState(invoice?.projectId || projects[0]?.id || '');
  const [billingType, setBillingType] = useState<BillingType>(invoice?.billingType || 'HORAS');
  const [dueDate, setDueDate] = useState(invoice?.dueDate || '2024-11-15');
  const [lateInterestRate, setLateInterestRate] = useState(invoice?.lateInterestRate ?? (settings.defaultLateInterestRate || 1.5));
  const [discount, setDiscount] = useState(invoice?.discount ?? (settings.defaultDiscount || 0));
  const [pixKey, setPixKey] = useState(invoice?.pixKey || (settings.legalAddress?.number ? '12.345.678/0001-90' : 'joao@freesworder.com.br'));
  const [notes, setNotes] = useState(invoice?.notes || 'Obrigado por escolher a Freesworder. Em caso de dúvidas, entre em contato.');

  const selectedClient = clients.find((c) => c.id === clientId) || clients[0];
  const selectedProject = projects.find((p) => p.id === projectId) || projects[0];

  const [items, setItems] = useState<InvoiceItem[]>(
    invoice?.items && invoice.items.length > 0
      ? invoice.items
      : [
          {
            id: 'item-1',
            description: 'Design de Interface (App Mobile)',
            quantity: 40,
            unitPrice: 80.0,
            total: 3200.0,
          },
        ]
  );

  const handleAddItem = () => {
    const newItem: InvoiceItem = {
      id: `item-${Date.now()}`,
      description: 'Novo serviço ou produto',
      quantity: 1,
      unitPrice: 100.0,
      total: 100.0,
    };
    setItems([...items, newItem]);
  };

  const handleSelectPredefinedProduct = (idx: number, prodId: string) => {
    const prod = products.find((p) => p.id === prodId);
    if (!prod) return;

    const updated = [...items];
    updated[idx] = {
      ...updated[idx],
      productServiceId: prod.id,
      description: prod.name,
      unitPrice: prod.defaultPrice,
      total: updated[idx].quantity * prod.defaultPrice,
    };
    setItems(updated);
  };

  const handleItemChange = (idx: number, field: keyof InvoiceItem, value: any) => {
    const updated = [...items];
    const item = { ...updated[idx], [field]: value };
    if (field === 'quantity' || field === 'unitPrice') {
      item.total = Number(item.quantity) * Number(item.unitPrice);
    }
    updated[idx] = item;
    setItems(updated);
  };

  const handleRemoveItem = (idx: number) => {
    setItems(items.filter((_, i) => i !== idx));
  };

  const subtotal = items.reduce((acc, i) => acc + i.total, 0);
  const total = Math.max(0, subtotal - discount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      alert('Adicione ao menos 1 item na fatura!');
      return;
    }

    onSave({
      clientId: selectedClient?.id || '',
      clientName: selectedClient?.companyName || selectedClient?.name || 'Cliente',
      clientEmail: selectedClient?.email || '',
      clientCnpj: selectedClient?.cnpjCpf || '',
      clientAddress: `${selectedClient?.address.street || ''}, ${selectedClient?.address.number || ''} - ${selectedClient?.address.city || ''}`,
      projectId: selectedProject?.id || '',
      projectName: selectedProject?.name || 'Projeto',
      billingType,
      items,
      subtotal,
      discount,
      lateInterestRate,
      lateInterestAmount: 0,
      total,
      issueDate: new Date().toISOString().split('T')[0],
      dueDate,
      status: 'PENDENTE',
      pixKey,
      notes,
    });
    onClose();
  };

  return (
    <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full my-6 overflow-hidden">
        <div class="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 class="text-base font-bold text-slate-900">
            {invoice ? 'Editar Fatura PIX' : 'Gerar Nova Fatura PIX'}
          </h3>
          <button onClick={onClose} class="text-slate-400 hover:text-slate-600">
            <X class="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} class="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Client & Project Selectors */}
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Cliente *</label>
              <select
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              >
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.companyName || c.contactName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Projeto Atrelado *</label>
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.projectCode})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Tipo de Cobrança</label>
              <select
                value={billingType}
                onChange={(e) => setBillingType(e.target.value as BillingType)}
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              >
                <option value="HORAS">HORAS (Cálculo por Horas Trabalhadas)</option>
                <option value="TOTAL">TOTAL (Valor Fechado do Projeto)</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Data de Vencimento *</label>
              <input
                type="date"
                required
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Chave PIX *</label>
              <input
                type="text"
                required
                value={pixKey}
                onChange={(e) => setPixKey(e.target.value)}
                placeholder="CNPJ, E-mail ou Telefone"
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          {/* Items Section */}
          <div class="pt-3 border-t border-slate-100 space-y-3">
            <div class="flex items-center justify-between">
              <h4 class="text-xs font-bold text-slate-900">Itens / Serviços da Fatura</h4>
              <button
                type="button"
                onClick={handleAddItem}
                class="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center space-x-1"
              >
                <Plus class="w-3.5 h-3.5" />
                <span>Adicionar Item</span>
              </button>
            </div>

            <div class="space-y-2">
              {items.map((item, idx) => (
                <div key={item.id} class="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                  <div class="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                    {/* Predefined product select */}
                    <div class="md:col-span-5">
                      <select
                        onChange={(e) => handleSelectPredefinedProduct(idx, e.target.value)}
                        class="w-full px-2 py-1 text-[11px] bg-white border border-slate-200 rounded-md mb-1 text-slate-600"
                      >
                        <option value="">-- Puxar do Catálogo de Produtos --</option>
                        {products.map((pr) => (
                          <option key={pr.id} value={pr.id}>
                            {pr.name} (R$ {pr.defaultPrice}/{pr.unit})
                          </option>
                        ))}
                      </select>

                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => handleItemChange(idx, 'description', e.target.value)}
                        placeholder="Descrição do item ou serviço"
                        class="w-full px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md"
                      />
                    </div>

                    <div class="md:col-span-2">
                      <label class="text-[10px] text-slate-400 block md:hidden">Qtd/Horas</label>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleItemChange(idx, 'quantity', Number(e.target.value))}
                        class="w-full px-2 py-1.5 text-xs bg-white border border-slate-200 rounded-md text-center"
                      />
                    </div>

                    <div class="md:col-span-2">
                      <label class="text-[10px] text-slate-400 block md:hidden">Valor Unit (R$)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={item.unitPrice}
                        onChange={(e) => handleItemChange(idx, 'unitPrice', Number(e.target.value))}
                        class="w-full px-2 py-1.5 text-xs bg-white border border-slate-200 rounded-md text-right"
                      />
                    </div>

                    <div class="md:col-span-2 text-right font-mono font-bold text-xs text-slate-900">
                      R$ {item.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>

                    <div class="md:col-span-1 text-right">
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(idx)}
                        class="p-1.5 text-red-500 hover:bg-red-50 rounded-md"
                      >
                        <Trash2 class="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Calculations Summary */}
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div class="flex justify-between text-slate-600">
              <span>Subtotal:</span>
              <span class="font-mono font-semibold">R$ {subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>

            <div class="flex justify-between items-center text-slate-600">
              <span class="flex items-center space-x-2">
                <span>Desconto (R$):</span>
                <input
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(Number(e.target.value))}
                  class="w-20 px-2 py-0.5 text-xs border border-slate-200 bg-white rounded-md text-right"
                />
              </span>
              <span class="font-mono text-red-600">- R$ {discount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>

            <div class="flex justify-between items-center text-slate-600 pt-1 border-t border-slate-200">
              <span class="flex items-center space-x-2">
                <span>Taxa Juros Atraso (% /mês):</span>
                <input
                  type="number"
                  step="0.1"
                  value={lateInterestRate}
                  onChange={(e) => setLateInterestRate(Number(e.target.value))}
                  class="w-16 px-2 py-0.5 text-xs border border-slate-200 bg-white rounded-md text-right"
                />
              </span>
              <span class="text-[11px] text-slate-400">Calculado automaticamente se vencer</span>
            </div>

            <div class="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-300">
              <span>Total a Pagar:</span>
              <span class="font-mono text-emerald-700">R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Observações do Rodapé</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>

          <div class="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              class="px-4 py-2 border border-slate-200 text-xs font-semibold rounded-lg text-slate-600"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="px-5 py-2 bg-[#0b1c30] text-white text-xs font-bold rounded-lg shadow-xs"
            >
              {invoice ? 'Salvar Alterações' : 'Gerar Fatura & QR Code'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
