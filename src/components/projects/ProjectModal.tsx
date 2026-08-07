import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';
import { Project, ProjectStatus } from '../../types';

interface ProjectModalProps {
  project?: Project | null;
  onClose: () => void;
  onSave: (data: any) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onSave }) => {
  const { clients } = useFreesworder();

  const [name, setName] = useState(project?.name || '');
  const [clientId, setClientId] = useState(project?.clientId || clients[0]?.id || '');
  const [description, setDescription] = useState(project?.description || '');
  const [coverUrl, setCoverUrl] = useState(project?.coverUrl || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80');
  const [startDate, setStartDate] = useState(project?.startDate || new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(project?.endDate || '2024-11-30');
  const [status, setStatus] = useState<ProjectStatus>(project?.status || 'EM_ANDAMENTO');
  const [totalValue, setTotalValue] = useState<number>(project?.totalValue || 12500);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedClient = clients.find((c) => c.id === clientId);
    onSave({
      name,
      clientId,
      clientName: selectedClient?.name || 'Cliente Sem Nome',
      clientAvatar: selectedClient?.avatarUrl,
      description,
      coverUrl,
      startDate,
      endDate,
      status,
      totalValue,
    });
    onClose();
  };

  return (
    <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-xl w-full my-8 overflow-hidden">
        <div class="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 class="text-base font-bold text-slate-900">
            {project ? 'Editar Projeto' : 'Criar Novo Projeto'}
          </h3>
          <button onClick={onClose} class="text-slate-400 hover:text-slate-600">
            <X class="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} class="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Nome do Projeto *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Redesign Plataforma E-commerce"
              class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
            />
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Cliente Atrelado *</label>
            <select
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.contactName})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Descrição do Escopo</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detalhes e marcos do projeto..."
              class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Data de Início</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Prazo Final *</label>
              <input
                type="date"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Valor do Projeto (R$)</label>
              <input
                type="number"
                required
                value={totalValue}
                onChange={(e) => setTotalValue(Number(e.target.value))}
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Status Atual</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              >
                <option value="EM_ANDAMENTO">Em Andamento</option>
                <option value="CONCLUIDO">Concluído</option>
                <option value="ATRASADO">Atrasado</option>
                <option value="CANCELADO">Cancelado</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Imagem de Capa (URL)</label>
            <input
              type="text"
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
              placeholder="https://images.unsplash.com/..."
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
              {project ? 'Salvar Alterações' : 'Criar Projeto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
