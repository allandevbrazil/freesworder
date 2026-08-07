import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Edit2,
  MoreHorizontal,
  Paperclip,
  Plus,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';
import { Project, Task, TaskColumn, TaskPriority } from '../../types';
import { generateProjectStatusWhatsappUrl } from '../../utils/whatsappHelper';
import { ProjectModal } from './ProjectModal';

interface ProjectDetailViewProps {
  project: Project;
  onBack: () => void;
}

const KANBAN_COLUMNS: { id: TaskColumn; label: string }[] = [
  { id: 'backlog', label: 'BACKLOG' },
  { id: 'refinement', label: 'REFINAMENTO' },
  { id: 'development', label: 'DESENVOLVIMENTO' },
  { id: 'developed', label: 'DESENVOLVIDO' },
  { id: 'homologation', label: 'HOMOLOGAÇÃO' },
  { id: 'production', label: 'PRODUÇÃO' },
];

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({ project, onBack }) => {
  const { clients, addTask, updateTask, deleteTask, updateProject, deleteProject } = useFreesworder();

  const client = clients.find((c) => c.id === project.clientId);

  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskPriority, setTaskPriority] = useState<TaskPriority>('MEDIA');
  const [taskColumn, setTaskColumn] = useState<TaskColumn>('backlog');
  const [taskDueDate, setTaskDueDate] = useState('15 Out');

  const [showAttachments, setShowAttachments] = useState(false);

  const openCreateTaskModal = (colId: TaskColumn = 'backlog') => {
    setEditingTask(null);
    setTaskTitle('');
    setTaskDesc('');
    setTaskPriority('MEDIA');
    setTaskColumn(colId);
    setTaskDueDate('15 Out');
    setIsTaskModalOpen(true);
  };

  const openEditTaskModal = (task: Task) => {
    setEditingTask(task);
    setTaskTitle(task.title);
    setTaskDesc(task.description || '');
    setTaskPriority(task.priority);
    setTaskColumn(task.columnId);
    setTaskDueDate(task.dueDate || '15 Out');
    setIsTaskModalOpen(true);
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    if (editingTask) {
      updateTask(project.id, editingTask.id, {
        title: taskTitle,
        description: taskDesc,
        priority: taskPriority,
        columnId: taskColumn,
        dueDate: taskDueDate,
      });
    } else {
      addTask(project.id, {
        title: taskTitle,
        description: taskDesc,
        priority: taskPriority,
        columnId: taskColumn,
        dueDate: taskDueDate,
      });
    }

    setTaskTitle('');
    setTaskDesc('');
    setEditingTask(null);
    setIsTaskModalOpen(false);
  };

  const getColumnNextPrev = (currentCol: TaskColumn) => {
    const idx = KANBAN_COLUMNS.findIndex((c) => c.id === currentCol);
    return {
      prev: idx > 0 ? KANBAN_COLUMNS[idx - 1].id : null,
      next: idx < KANBAN_COLUMNS.length - 1 ? KANBAN_COLUMNS[idx + 1].id : null,
    };
  };

  return (
    <div id="project-detail-view" class="space-y-6 pb-12">
      {/* Top Navigation & Breadcrumbs */}
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={onBack}
            class="text-xs text-slate-500 hover:text-slate-900 flex items-center space-x-1 mb-1 font-semibold"
          >
            <ArrowLeft class="w-3.5 h-3.5" />
            <span>Voltar para Lista de Projetos</span>
          </button>
          <p class="text-xs text-slate-400">Projetos &gt; {project.clientName}</p>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight mt-0.5">
            {project.name}
          </h2>
        </div>

        <div class="flex items-center space-x-3">
          {client && (
            <a
              href={generateProjectStatusWhatsappUrl(project, client.phone)}
              target="_blank"
              rel="noopener noreferrer"
              class="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-lg border border-emerald-200 flex items-center space-x-1.5"
            >
              <Send class="w-3.5 h-3.5 text-emerald-600" />
              <span>Status no WhatsApp</span>
            </a>
          )}

          <button
            onClick={() => setShowAttachments(!showAttachments)}
            class="px-3.5 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg flex items-center space-x-1.5 shadow-2xs hover:bg-slate-50"
          >
            <Paperclip class="w-3.5 h-3.5 text-slate-500" />
            <span>Anexos ({project.files.length})</span>
          </button>

          <button
            onClick={() => setIsProjectModalOpen(true)}
            class="px-3 py-2 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg flex items-center space-x-1 shadow-2xs"
          >
            <Edit2 class="w-3.5 h-3.5 text-slate-600" />
            <span>Editar</span>
          </button>

          <button
            onClick={() => {
              if (confirm(`Excluir o projeto ${project.name}?`)) {
                deleteProject(project.id);
                onBack();
              }
            }}
            class="px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 text-xs font-semibold rounded-lg flex items-center space-x-1 border border-red-200"
          >
            <Trash2 class="w-3.5 h-3.5" />
            <span>Excluir</span>
          </button>

          <button
            onClick={() => openCreateTaskModal('backlog')}
            class="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold rounded-lg flex items-center space-x-1.5 shadow-xs"
          >
            <Plus class="w-4 h-4" />
            <span>Nova Tarefa</span>
          </button>
        </div>
      </div>

      {/* Attachments Panel Toggle */}
      {showAttachments && (
        <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-bold text-slate-900">Arquivos do Projeto</h4>
            <button onClick={() => setShowAttachments(false)} class="text-slate-400 hover:text-slate-600">
              <X class="w-4 h-4" />
            </button>
          </div>
          {project.files.length === 0 ? (
            <p class="text-xs text-slate-400">Nenhum arquivo anexado ainda.</p>
          ) : (
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.files.map((file) => (
                <div key={file.id} class="p-3 bg-white rounded-lg border border-slate-200 flex items-center justify-between">
                  <div class="flex items-center space-x-2">
                    <Paperclip class="w-4 h-4 text-slate-400" />
                    <div>
                      <span class="text-xs font-semibold text-slate-800 block">{file.name}</span>
                      <span class="text-[10px] text-slate-400">{file.size} • {file.uploadedAt}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Kanban / Scrum Drag & Drop Board - 6 Columns */}
      <div id="kanban-scrum-board" class="overflow-x-auto pb-4">
        <div class="flex space-x-4 min-w-[1280px]">
          {KANBAN_COLUMNS.map((col) => {
            const colTasks = project.tasks.filter((t) => t.columnId === col.id);

            return (
              <div
                key={col.id}
                class="w-72 bg-slate-100/70 p-3 rounded-xl border border-slate-200/80 flex flex-col shrink-0 min-h-[500px]"
              >
                {/* Column Header */}
                <div class="flex items-center justify-between pb-3 mb-2 border-b border-slate-200">
                  <div class="flex items-center space-x-2">
                    <span class="text-[11px] font-extrabold tracking-wider text-slate-700">
                      {col.label}
                    </span>
                    <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-200 font-bold text-slate-600">
                      {colTasks.length}
                    </span>
                  </div>
                  <button class="text-slate-400 hover:text-slate-600">
                    <MoreHorizontal class="w-4 h-4" />
                  </button>
                </div>

                {/* Column Tasks List */}
                <div class="space-y-3 flex-1 overflow-y-auto">
                  {colTasks.length === 0 ? (
                    <div class="h-24 border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center text-[11px] text-slate-400 italic">
                      Nenhuma tarefa
                    </div>
                  ) : (
                    colTasks.map((task) => {
                      const { prev, next } = getColumnNextPrev(task.columnId);

                      return (
                        <div
                          key={task.id}
                          class="bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs hover:shadow-xs transition-shadow space-y-2.5"
                        >
                          {/* Top Tag, Task # & Actions */}
                          <div class="flex items-center justify-between">
                            <div class="flex items-center space-x-1.5">
                              <span
                                class={`text-[10px] font-extrabold px-2 py-0.5 rounded-xs tracking-wider ${
                                  task.priority === 'ALTA'
                                    ? 'bg-red-100 text-red-800'
                                    : task.priority === 'MEDIA'
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-emerald-100 text-emerald-800'
                                }`}
                              >
                                {task.priority}
                              </span>
                              <span class="text-[10px] font-mono text-slate-400">{task.taskNumber}</span>
                            </div>

                            <div class="flex items-center space-x-1">
                              <button
                                onClick={() => openEditTaskModal(task)}
                                class="p-1 hover:bg-slate-100 text-slate-500 rounded-xs"
                                title="Editar Tarefa"
                              >
                                <Edit2 class="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Excluir a tarefa ${task.title}?`)) {
                                    deleteTask(project.id, task.id);
                                  }
                                }}
                                class="p-1 hover:bg-red-50 text-red-500 rounded-xs"
                                title="Excluir Tarefa"
                              >
                                <Trash2 class="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          {/* Title */}
                          <h4 class="text-xs font-bold text-slate-900 leading-snug">{task.title}</h4>
                          {task.description && (
                            <p class="text-[11px] text-slate-500 line-clamp-2">{task.description}</p>
                          )}

                          {/* Footer Info & Move Column Action */}
                          <div class="flex items-center justify-between pt-2 border-t border-slate-100 text-[10px]">
                            <span class="text-slate-400 font-medium">📅 {task.dueDate || 'Sem prazo'}</span>

                            <div class="flex items-center space-x-1">
                              {prev && (
                                <button
                                  onClick={() => moveTask(project.id, task.id, prev)}
                                  class="p-1 hover:bg-slate-100 rounded-xs text-slate-500"
                                  title="Mover para esquerda"
                                >
                                  <ChevronLeft class="w-3.5 h-3.5" />
                                </button>
                              )}
                              {next && (
                                <button
                                  onClick={() => moveTask(project.id, task.id, next)}
                                  class="p-1 hover:bg-slate-100 rounded-xs text-slate-500"
                                  title="Mover para direita"
                                >
                                  <ChevronRight class="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Quick Add Card Button */}
                <button
                  onClick={() => {
                    setTaskColumn(col.id);
                    setIsTaskModalOpen(true);
                  }}
                  class="mt-3 py-2 w-full text-center text-xs text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 rounded-lg font-medium transition-colors border border-transparent hover:border-slate-300"
                >
                  + Criar Card
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Task Creation / Edit Modal */}
      {isTaskModalOpen && (
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div class="bg-white rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl border border-slate-200">
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 class="text-base font-bold text-slate-900">
                {editingTask ? 'Editar Tarefa Kanban' : 'Nova Tarefa Kanban'}
              </h3>
              <button onClick={() => setIsTaskModalOpen(false)} class="text-slate-400 hover:text-slate-600">
                <X class="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleTaskSubmit} class="space-y-3">
              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Título da Tarefa *</label>
                <input
                  type="text"
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="Ex: Definir arquitetura de checkout"
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label class="block text-xs font-semibold text-slate-700 mb-1">Descrição</label>
                <textarea
                  rows={2}
                  value={taskDesc}
                  onChange={(e) => setTaskDesc(e.target.value)}
                  placeholder="Detalhamento do card..."
                  class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Coluna</label>
                  <select
                    value={taskColumn}
                    onChange={(e) => setTaskColumn(e.target.value as TaskColumn)}
                    class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    {KANBAN_COLUMNS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label class="block text-xs font-semibold text-slate-700 mb-1">Prioridade</label>
                  <select
                    value={taskPriority}
                    onChange={(e) => setTaskPriority(e.target.value as TaskPriority)}
                    class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <option value="BAIXA">BAIXA</option>
                    <option value="MEDIA">MEDIA</option>
                    <option value="ALTA">ALTA</option>
                  </select>
                </div>
              </div>

              <div class="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsTaskModalOpen(false)}
                  class="px-4 py-2 border border-slate-200 text-xs font-semibold rounded-lg text-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  class="px-5 py-2 bg-slate-950 text-white text-xs font-bold rounded-lg"
                >
                  {editingTask ? 'Salvar Alterações' : 'Adicionar Card'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Project Modal */}
      {isProjectModalOpen && (
        <ProjectModal
          project={project}
          onClose={() => setIsProjectModalOpen(false)}
          onSave={(data) => {
            updateProject(project.id, data);
            setIsProjectModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
