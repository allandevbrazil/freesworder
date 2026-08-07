import React, { useState } from 'react';
import { Edit2, Package, Plus, Search, Trash2 } from 'lucide-react';
import { useFreesworder } from '../../context/FreesworderContext';
import { ProductService } from '../../types';
import { ProductModal } from './ProductModal';

export const ProductsView: React.FC = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useFreesworder();

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<ProductService | null>(null);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="products-view" class="space-y-6 pb-12">
      {/* Top Header */}
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 tracking-tight">Produtos e Serviços</h2>
          <p class="text-xs text-slate-500 mt-0.5">
            Mantenha seu catálogo de preços e horas atualizado para agilizar a criação de faturas.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          class="px-4 py-2 bg-[#0b1c30] hover:bg-slate-800 text-white text-xs font-semibold rounded-lg flex items-center space-x-1.5 shadow-xs"
        >
          <Plus class="w-4 h-4" />
          <span>Novo Item</span>
        </button>
      </div>

      {/* Catalog Table Card */}
      <div class="bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
        <div class="flex items-center justify-between">
          <div class="relative w-full sm:w-72">
            <Search class="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar no catálogo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              class="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
            />
          </div>

          <span class="text-xs text-slate-500 font-medium">
            Total: {filteredProducts.length} itens cadastrados
          </span>
        </div>

        {/* Table */}
        <div class="overflow-x-auto rounded-lg border border-slate-200">
          <table class="w-full text-left text-xs">
            <thead class="bg-slate-50 border-b border-slate-200 font-bold uppercase tracking-wider text-[11px] text-slate-600">
              <tr>
                <th class="py-3 px-4">Item / Serviço</th>
                <th class="py-3 px-4">Categoria</th>
                <th class="py-3 px-4">Tipo</th>
                <th class="py-3 px-4">Unidade</th>
                <th class="py-3 px-4 text-right">Preço Padrão</th>
                <th class="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} class="py-8 text-center text-slate-400">
                    Nenhum item encontrado no catálogo.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p.id} class="hover:bg-slate-50/80 transition-colors">
                    <td class="py-3.5 px-4">
                      <div class="flex items-center space-x-3">
                        <div class="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                          <Package class="w-4 h-4 text-slate-600" />
                        </div>
                        <div>
                          <span class="font-bold text-slate-900 block">{p.name}</span>
                          <span class="text-[10px] text-slate-400 line-clamp-1">{p.description}</span>
                        </div>
                      </div>
                    </td>

                    <td class="py-3.5 px-4 font-medium text-slate-700">{p.category}</td>

                    <td class="py-3.5 px-4">
                      <span
                        class={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          p.type === 'SERVICO'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-indigo-100 text-indigo-800'
                        }`}
                      >
                        {p.type}
                      </span>
                    </td>

                    <td class="py-3.5 px-4 font-mono text-slate-600">/ {p.unit}</td>

                    <td class="py-3.5 px-4 text-right font-mono font-bold text-slate-900">
                      R$ {p.defaultPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </td>

                    <td class="py-3.5 px-4 text-right">
                      <div class="flex items-center justify-end space-x-1">
                        <button
                          onClick={() => setEditingProduct(p)}
                          class="p-1.5 text-slate-600 hover:bg-slate-100 rounded-md"
                          title="Editar Item"
                        >
                          <Edit2 class="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Deseja excluir ${p.name}?`)) {
                              deleteProduct(p.id);
                            }
                          }}
                          class="p-1.5 text-red-500 hover:bg-red-50 rounded-md"
                          title="Excluir Item"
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
        <ProductModal
          onClose={() => setIsAddModalOpen(false)}
          onSave={(data) => addProduct(data)}
        />
      )}

      {/* Edit Modal */}
      {editingProduct && (
        <ProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={(data) => {
            updateProduct(editingProduct.id, data);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
};
