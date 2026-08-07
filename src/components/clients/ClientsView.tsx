import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Edit2,
  Eye,
  FileSpreadsheet,
  Filter,
  Plus,
  Search,
  Send,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';
import { Client } from '../../types';
import { generateClientWhatsappUrl } from '../../utils/whatsappHelper';
import { ClientDetailModal } from './ClientDetailModal';
import { ClientModal } from './ClientModal';

export const ClientsView: React.FC = () => {
  const { clients, addClient, updateClient, deleteClient, importClientsCsv } = useFreesworder();

  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [selectedClientDetail, setSelectedClientDetail] = useState<Client | null>(null);
  const [isCsvModalOpen, setIsCsvModalOpen] = useState<boolean>(false);
  const [csvText, setCsvText] = useState<string>('');

  // Filtering
  const filteredClients = clients.filter((c) => {
    const matchesStatus = filterStatus === 'ALL' || c.status === filterStatus;
    const matchesQuery =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.contactName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  const pageSize = 5;
  const totalPages = Math.ceil(filteredClients.length / pageSize) || 1;
  const paginatedClients = filteredClients.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleCsvImport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!csvText.trim()) return;

    const lines = csvText.trim().split('\n');
    const imported: Omit<Client, 'id' | 'createdAt' | 'totalLtv'>[] = [];

    lines.forEach((line) => {
      const parts = line.split(',');
      if (parts.length >= 3) {
        imported.push({
          name: parts[0]?.trim() || 'Cliente CSV',
          contactName: parts[1]?.trim() || 'Contato',
          companyName: parts[0]?.trim() || '',
          cnpjCpf: '00.000.000/0001-00',
          email: parts[2]?.trim() || 'email@cliente.com',
          phone: parts[3]?.trim() || '+5511999999999',
          avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80',
          address: {
            street: 'Rua Exemplo',
            number: '100',
            neighborhood: 'Centro',
            city: 'São Paulo',
            state: 'SP',
            zipCode: '01000-000',
          },
          status: 'ATIVO',
          notes: 'Importado via CSV',
        });
      }
    });

    if (imported.length > 0) {
      importClientsCsv(imported);
      setCsvText('');
      setIsCsvModalOpen(false);
    }
  };

  return (
    <div id="clients-view" class="space-y-6 pb-12">
      {/* Top Header */}
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight">Clientes</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            Gerencie seus relacionamentos com clientes, detalhes de contato e histórico de projetos.
          </p>
        </div>

        <div class="flex items-center space-x-3">
          <button
            onClick={() => setIsCsvModalOpen(true)}
            class="px-3.5 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg flex items-center space-x-1.5 shadow-2xs"
          >
            <FileSpreadsheet class="w-4 h-4 text-slate-500" />
            <span>Importar CSV</span>
          </button>

          <button
            onClick={() => setIsAddModalOpen(true)}
            class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg flex items-center space-x-1.5 shadow-xs"
          >
            <Plus class="w-4 h-4" />
            <span>Adicionar Novo Cliente</span>
          </button>
        </div>
      </div>

      {/* Table Filters & Search Bar */}
      <div class="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Dropdown status */}
          <div class="relative w-full sm:w-56">
            <Filter class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={filterStatus}
              onChange={(e) => {
                setFilterStatus(e.target.value);
                setCurrentPage(1);
              }}
              class="w-full pl-9 pr-8 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium focus:bg-white focus:outline-hidden"
            >
              <option value="ALL">Todos os Clientes</option>
              <option value="ATIVO">Ativos Apenas</option>
              <option value="INATIVO">Inativos</option>
            </select>
          </div>

          {/* Search box */}
          <div class="relative w-full sm:w-72">
            <Search class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filtrar clientes..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              class="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-hidden"
            />
          </div>
        </div>

        {/* Data Table */}
        <div class="overflow-x-auto rounded-lg border border-slate-200">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 border-b border-slate-200 font-bold uppercase tracking-wider text-[11px] text-slate-600">
              <tr>
                <th class="py-3 px-4">Nome do Cliente</th>
                <th class="py-3 px-4">E-mail</th>
                <th class="py-3 px-4">Telefone</th>
                <th class="py-3 px-4">Endereço</th>
                <th class="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
              {paginatedClients.length === 0 ? (
                <tr>
                  <td colSpan={5} class="py-8 text-center text-slate-400">
                    Nenhum cliente encontrado.
                  </td>
                </tr>
              ) : (
                paginatedClients.map((client) => (
                  <tr
                    key={client.id}
                    class="hover:bg-slate-50/80 transition-colors cursor-pointer group"
                  >
                    <td
                      onClick={() => setSelectedClientDetail(client)}
                      class="py-3.5 px-4"
                    >
                      <div class="flex items-center space-x-3">
                        <img
                          src={client.avatarUrl}
                          alt={client.name}
                          class="w-8 h-8 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <span class="font-bold text-slate-900 group-hover:text-blue-600 block">
                            {client.name}
                          </span>
                          <span class="text-[10px] text-slate-400 font-medium">
                            {client.contactName}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td
                      onClick={() => setSelectedClientDetail(client)}
                      class="py-3.5 px-4 text-slate-600"
                    >
                      {client.email}
                    </td>

                    <td
                      onClick={() => setSelectedClientDetail(client)}
                      class="py-3.5 px-4 font-mono text-slate-600"
                    >
                      {client.phone}
                    </td>

                    <td
                      onClick={() => setSelectedClientDetail(client)}
                      class="py-3.5 px-4 text-slate-500 max-w-xs truncate"
                    >
                      {client.address.street}, {client.address.number} - {client.address.city}
                    </td>

                    <td class="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div class="flex items-center justify-end space-x-1.5">
                        <a
                          href={generateClientWhatsappUrl(client)}
                          target="_blank"
                          rel="noopener noreferrer"
                          class="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-md border border-emerald-200 transition-colors"
                          title="Conversar no WhatsApp"
                        >
                          <Send class="w-3.5 h-3.5 text-emerald-600" />
                        </a>

                        <button
                          onClick={() => setSelectedClientDetail(client)}
                          class="p-1.5 hover:bg-slate-100 text-slate-600 rounded-md"
                          title="Ver Detalhes"
                        >
                          <Eye class="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setEditingClient(client)}
                          class="p-1.5 hover:bg-slate-100 text-slate-600 rounded-md"
                          title="Editar Cliente"
                        >
                          <Edit2 class="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => {
                            if (confirm(`Excluir o cliente ${client.name}?`)) {
                              deleteClient(client.id);
                            }
                          }}
                          class="p-1.5 hover:bg-red-50 text-red-500 rounded-md"
                          title="Excluir Cliente"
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

        {/* Pagination Footer */}
        <div class="flex items-center justify-between pt-2 text-xs text-slate-500">
          <span>
            Mostrando {filteredClients.length === 0 ? 0 : (currentPage - 1) * pageSize + 1} a{' '}
            {Math.min(currentPage * pageSize, filteredClients.length)} de {filteredClients.length} clientes
          </span>

          <div class="flex items-center space-x-1">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              class="p-1.5 rounded-md border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => setCurrentPage(num)}
                class={`px-3 py-1 rounded-md text-xs font-semibold ${
                  currentPage === num
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {num}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              class="p-1.5 rounded-md border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Add Client Modal */}
      {isAddModalOpen && (
        <ClientModal
          onClose={() => setIsAddModalOpen(false)}
          onSave={(data) => addClient(data)}
        />
      )}

      {/* Edit Client Modal */}
      {editingClient && (
        <ClientModal
          client={editingClient}
          onClose={() => setEditingClient(null)}
          onSave={(data) => {
            updateClient(editingClient.id, data);
            setEditingClient(null);
          }}
        />
      )}

      {/* Detail Client Modal */}
      {selectedClientDetail && (
        <ClientDetailModal
          client={selectedClientDetail}
          onClose={() => setSelectedClientDetail(null)}
          onEdit={(cli) => {
            setSelectedClientDetail(null);
            setEditingClient(cli);
          }}
        />
      )}

      {/* CSV Import Modal */}
      {isCsvModalOpen && (
        <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div class="bg-white rounded-2xl p-6 max-w-lg w-full space-y-4 shadow-2xl border border-slate-200">
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 class="text-base font-bold text-slate-900 flex items-center space-x-2">
                <Upload class="w-4 h-4 text-blue-600" />
                <span>Importar Lista de Clientes (CSV)</span>
              </h3>
              <button onClick={() => setIsCsvModalOpen(false)} class="text-slate-400 hover:text-slate-600">
                <X class="w-4 h-4" />
              </button>
            </div>

            <p class="text-xs text-slate-500">
              Cole abaixo suas linhas em formato CSV separado por vírgulas: <br />
              <code class="text-[10px] bg-slate-100 p-1 rounded-xs block mt-1">
                NomeEmpresa, NomeContato, email@empresa.com, +551199999999
              </code>
            </p>

            <form onSubmit={handleCsvImport} class="space-y-4">
              <textarea
                rows={5}
                required
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                placeholder="Empresa Alfa, Maria Souza, maria@alfa.com, +5511988887777&#10;Beta Tech, Roberto Lima, roberto@beta.io, +5511977776666"
                class="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg font-mono focus:bg-white"
              />

              <div class="flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsCsvModalOpen(false)}
                  class="px-4 py-2 border border-slate-200 text-xs font-semibold rounded-lg text-slate-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-xs"
                >
                  Processar Importação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
