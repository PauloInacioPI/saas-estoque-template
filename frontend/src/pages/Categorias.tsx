import { Plus } from 'lucide-react';

export default function Categorias() {
  // TODO: buscar categorias da API
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Categorias</h1>
        <button className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
          <Plus size={18} />
          Nova Categoria
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-8 text-center">
          <p className="text-sm text-gray-400">Nenhuma categoria cadastrada.</p>
        </div>
      </div>
    </div>
  );
}
