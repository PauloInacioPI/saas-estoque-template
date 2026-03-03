import { Plus, Search } from 'lucide-react';

export default function Produtos() {
  // TODO: buscar produtos da API
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Produtos</h1>
        <button className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
          <Plus size={18} />
          Novo Produto
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar produtos..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Produto</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">SKU</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Categoria</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Estoque</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Preço Venda</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={7} className="px-4 py-12 text-center text-sm text-gray-400">
                Nenhum produto cadastrado.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
