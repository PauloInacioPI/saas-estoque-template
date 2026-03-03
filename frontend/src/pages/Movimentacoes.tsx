import { Plus, Search, ArrowDown, ArrowUp } from 'lucide-react';

export default function Movimentacoes() {
  // TODO: buscar movimentações da API
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Movimentações</h1>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
            <ArrowDown size={18} />
            Entrada
          </button>
          <button className="flex items-center gap-2 bg-red-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
            <ArrowUp size={18} />
            Saída
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex gap-3">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar movimentações..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <select className="border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option value="">Todos os tipos</option>
            <option value="entrada">Entrada</option>
            <option value="saida">Saída</option>
          </select>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 text-left">
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Data</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Tipo</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Produto</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Quantidade</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Motivo</th>
              <th className="px-4 py-3 text-xs font-medium text-gray-500 uppercase">Responsável</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={6} className="px-4 py-12 text-center text-sm text-gray-400">
                Nenhuma movimentação registrada.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
