import React, { useState } from 'react';
import { X } from 'lucide-react';
import { ProductService, ProductType, ServiceUnit } from '../../types';

interface ProductModalProps {
  product?: ProductService | null;
  onClose: () => void;
  onSave: (data: any) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onSave }) => {
  const [name, setName] = useState(product?.name || '');
  const [type, setType] = useState<ProductType>(product?.type || 'SERVICO');
  const [category, setCategory] = useState(product?.category || 'Design & UI/UX');
  const [description, setDescription] = useState(product?.description || '');
  const [defaultPrice, setDefaultPrice] = useState<number>(product?.defaultPrice || 120);
  const [unit, setUnit] = useState<ServiceUnit>(product?.unit || 'HORA');
  const [status, setStatus] = useState(product?.status || 'ATIVO');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      type,
      category,
      description,
      defaultPrice,
      unit,
      status,
    });
    onClose();
  };

  return (
    <div class="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
        <div class="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h3 class="text-base font-bold text-slate-900">
            {product ? 'Editar Item do Catálogo' : 'Cadastrar Produto / Serviço'}
          </h3>
          <button onClick={onClose} class="text-slate-400 hover:text-slate-600">
            <X class="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} class="p-6 space-y-4">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Nome do Item *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Consultoria UI/UX & Figma"
              class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Tipo</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ProductType)}
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              >
                <option value="SERVICO">Serviço</option>
                <option value="PRODUTO">Produto</option>
              </select>
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Categoria</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Ex: Desenvolvimento Web"
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Preço Padrão (R$) *</label>
              <input
                type="number"
                step="0.01"
                required
                value={defaultPrice}
                onChange={(e) => setDefaultPrice(Number(e.target.value))}
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">Unidade de Medida</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as ServiceUnit)}
                class="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg"
              >
                <option value="HORA">Por Hora (HORA)</option>
                <option value="PROJETO">Por Projeto (PROJETO)</option>
                <option value="MES">Por Mês (MES)</option>
                <option value="UNIDADE">Por Unidade (UNIDADE)</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Descrição Comercial</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detalhes que aparecerão no orçamento e na fatura..."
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
              {product ? 'Salvar Alterações' : 'Cadastrar Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
