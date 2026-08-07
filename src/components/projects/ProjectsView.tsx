import React, { useState } from 'react';
import { Briefcase, Edit2, Eye, Filter, Plus, Search, Trash2 } from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';
import { Project } from '../../types';
import { ProjectDetailView } from './ProjectDetailView';
import { ProjectModal } from './ProjectModal';

export const ProjectsView: React.FC = () => {
  const { projects, addProject, updateProject, deleteProject, selectedProject, setSelectedProject } = useFreesworder();

  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  // If a project is currently selected for detail Kanban view
  if (selectedProject) {
    return (
      <ProjectDetailView
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
      />
    );
  }

  const inProgressCount = projects.filter((p) => p.status === 'EM_ANDAMENTO').length;
  const completedCount = projects.filter((p) => p.status === 'CONCLUIDO').length;
  const delayedCount = projects.filter((p) => p.status === 'ATRASADO').length;

  const filteredProjects = projects.filter((p) => {
    const matchesStatus = filterStatus === 'ALL' || p.status === filterStatus;
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.projectCode.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div id="projects-view" class="space-y-6 pb-12">
      {/* Top Header */}
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight">Projetos</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            Gerencie seus projetos, prazos e faturamento.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          class="px-4 py-2 bg-[#006c49] hover:bg-[#005236] text-white text-xs font-semibold rounded-lg flex items-center space-x-1.5 shadow-xs"
        >
          <Plus class="w-4 h-4" />
          <span>Novo Projeto</span>
        </button>
      </div>

      {/* KPI Cards Row matching Stitch mockup */}
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span class="text-[10px] font-bold tracking-wider uppercase text-slate-400">EM ANDAMENTO</span>
          <span class="text-3xl font-extrabold text-slate-900 block">{inProgressCount}</span>
        </div>

        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span class="text-[10px] font-bold tracking-wider uppercase text-slate-400">CONCLUÍDOS (MÊS)</span>
          <span class="text-3xl font-extrabold text-slate-900 block">{completedCount}</span>
        </div>

        <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span class="text-[10px] font-bold tracking-wider uppercase text-slate-400 text-red-500">ATRASADOS</span>
          <span class="text-3xl font-extrabold text-red-600 block">{delayedCount}</span>
        </div>
      </div>

      {/* Filters & Projects Table */}
      <div class="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="relative w-full sm:w-60">
            <Filter class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              class="w-full pl-9 pr-8 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium"
            >
              <option value="ALL">Todos os Status</option>
              <option value="EM_ANDAMENTO">Em Andamento</option>
              <option value="CONCLUIDO">Concluído</option>
              <option value="ATRASADO">Atrasado</option>
            </select>
          </div>

          <div class="relative w-full sm:w-72">
            <Search class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por nome ou cliente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              class="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>
        </div>

        {/* Table */}
        <div class="overflow-x-auto rounded-lg border border-slate-200">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 border-b border-slate-200 font-bold uppercase tracking-wider text-[11px] text-slate-600">
              <tr>
                <th class="py-3 px-4">Nome do Projeto</th>
                <th class="py-3 px-4">Cliente</th>
                <th class="py-3 px-4">Data de Início</th>
                <th class="py-3 px-4">Prazo Final</th>
                <th class="py-3 px-4">Status</th>
                <th class="py-3 px-4 text-right">Valor</th>
                <th class="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={7} class="py-8 text-center text-slate-400">
                    Nenhum projeto encontrado.
                  </td>
                </tr>
              ) : (
                filteredProjects.map((p) => (
                  <tr
                    key={p.id}
                    onClick={() => setSelectedProject(p)}
                    class="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                  >
                    <td class="py-3.5 px-4">
                      <div class="flex items-center space-x-3">
                        <div class="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                          <Briefcase class="w-4 h-4 text-slate-600" />
                        </div>
                        <div>
                          <span class="font-bold text-slate-900 group-hover:text-blue-600 block">
                            {p.name}
                          </span>
                          <span class="text-[10px] font-mono text-slate-400">{p.projectCode}</span>
                        </div>
                      </div>
                    </td>

                    <td class="py-3.5 px-4 text-slate-700 font-medium">{p.clientName}</td>
                    <td class="py-3.5 px-4 text-slate-500 font-mono">{p.startDate}</td>
                    <td class="py-3.5 px-4 text-slate-500 font-mono">{p.endDate}</td>

                    <td class="py-3.5 px-4">
                      <span
                        class={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          p.status === 'CONCLUIDO'
                            ? 'bg-emerald-100 text-emerald-800'
                            : p.status === 'ATRASADO'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {p.status.replace('_', ' ')}
                      </span>
                    </td>

                    <td class="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                      R$ {p.totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>

                    <td class="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div class="flex items-center justify-end space-x-1.5">
                        <button
                          onClick={() => setSelectedProject(p)}
                          class="p-1.5 hover:bg-slate-100 text-slate-600 rounded-md"
                          title="Abrir Kanban / Detalhes"
                        >
                          <Eye class="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setEditingProject(p)}
                          class="p-1.5 hover:bg-slate-100 text-slate-600 rounded-md"
                          title="Editar Projeto"
                        >
                          <Edit2 class="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => {
                            if (confirm(`Excluir o projeto ${p.name}?`)) {
                              deleteProject(p.id);
                            }
                          }}
                          class="p-1.5 hover:bg-red-50 text-red-500 rounded-md"
                          title="Excluir Projeto"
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

      {/* Add Modal */}
      {isAddModalOpen && (
        <ProjectModal
          onClose={() => setIsAddModalOpen(false)}
          onSave={(data) => addProject(data)}
        />
      )}

      {/* Edit Modal */}
      {editingProject && (
        <ProjectModal
          project={editingProject}
          onClose={() => setEditingProject(null)}
          onSave={(data) => {
            updateProject(editingProject.id, data);
            setEditingProject(null);
          }}
        />
      )}
    </div>
  );
};
