import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Client } from '../../types';

interface ClientModalProps {
  client?: Client | null;
  onClose: () => void;
  onSave: (clientData: any) => void;
}

export const ClientModal: React.FC<ClientModalProps> = ({ client, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: client?.name || '',
    contactName: client?.contactName || '',
    companyName: client?.companyName || '',
    cnpjCpf: client?.cnpjCpf || '',
    email: client?.email || '',
    phone: client?.phone || '',
    avatarUrl: client?.avatarUrl || 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
    address: {
      street: client?.address.street || '',
      number: client?.address.number || '',
      complement: client?.address.complement || '',
      neighborhood: client?.address.neighborhood || '',
      city: client?.address.city || '',
      state: client?.address.state || 'SP',
      zipCode: client?.address.zipCode || '',
    },
    status: client?.status || 'ATIVO',
    notes: client?.notes || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full my-8 overflow-hidden">
        
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <h3 class="text-base font-bold text-slate-900">
            {client ? 'Editar Cliente' : 'Adicionar Novo Cliente'}
          </h3>
          <button onClick={onClose} class="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
            <X class="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} class="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Empresa / Nome Fantasia *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ex: TechNova Solutions"
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Nome do Contato Principal *</label>
              <input
                type="text"
                required
                value={formData.contactName}
                onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                placeholder="Ex: Carlos Eduardo Silva"
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">E-mail Corporativo *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="contato@empresa.com.br"
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Telefone / WhatsApp *</label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+55 (11) 98765-4321"
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">CNPJ / CPF *</label>
              <input
                type="text"
                required
                value={formData.cnpjCpf}
                onChange={(e) => setFormData({ ...formData, cnpjCpf: e.target.value })}
                placeholder="12.345.678/0001-90"
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Razão Social</label>
              <input
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                placeholder="TechNova Solutions Ltda"
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-slate-800"
              />
            </div>
          </div>

          <div class="pt-2 border-t border-slate-100">
            <h4 class="text-xs font-bold text-slate-900 mb-2">Endereço Completo</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label class="block text-[11px] text-slate-600 mb-1">CEP</label>
                <input
                  type="text"
                  value={formData.address.zipCode}
                  onChange={(e) => setFormData({ ...formData, address: { ...formData.address, zipCode: e.target.value } })}
                  placeholder="01310-100"
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div class="md:col-span-2">
                <label class="block text-[11px] text-slate-600 mb-1">Logradouro / Rua</label>
                <input
                  type="text"
                  value={formData.address.street}
                  onChange={(e) => setFormData({ ...formData, address: { ...formData.address, street: e.target.value } })}
                  placeholder="Avenida Paulista"
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-[11px] text-slate-600 mb-1">Número</label>
                <input
                  type="text"
                  value={formData.address.number}
                  onChange={(e) => setFormData({ ...formData, address: { ...formData.address, number: e.target.value } })}
                  placeholder="1578"
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-[11px] text-slate-600 mb-1">Cidade</label>
                <input
                  type="text"
                  value={formData.address.city}
                  onChange={(e) => setFormData({ ...formData, address: { ...formData.address, city: e.target.value } })}
                  placeholder="São Paulo"
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-[11px] text-slate-600 mb-1">Estado (UF)</label>
                <input
                  type="text"
                  value={formData.address.state}
                  onChange={(e) => setFormData({ ...formData, address: { ...formData.address, state: e.target.value } })}
                  placeholder="SP"
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>
            </div>
          </div>

          <div class="pt-2">
            <label class="block text-xs font-semibold text-slate-700 mb-1">Observações Internas</label>
            <textarea
              rows={2}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Detalhes de preferências ou histórico..."
              class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>

          <div class="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              class="px-4 py-2 border border-slate-200 text-slate-600 text-xs font-semibold rounded-lg hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="px-5 py-2 bg-[#0b1c30] hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-xs"
            >
              {client ? 'Salvar Alterações' : 'Cadastrar Cliente'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
