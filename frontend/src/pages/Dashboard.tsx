import { Package, FolderOpen, AlertTriangle, ArrowLeftRight, DollarSign } from 'lucide-react';
import StatCard from '../components/StatCard';

export default function Dashboard() {
  // TODO: buscar dados reais da API
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        <StatCard title="Total Produtos" value={0} icon={Package} />
        <StatCard title="Categorias" value={0} icon={FolderOpen} color="text-green-600" />
        <StatCard title="Estoque Baixo" value={0} icon={AlertTriangle} color="text-amber-600" />
        <StatCard title="Movimentações Hoje" value={0} icon={ArrowLeftRight} color="text-blue-600" />
        <StatCard title="Valor em Estoque" value="R$ 0,00" icon={DollarSign} color="text-emerald-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Últimas Movimentações</h2>
          <p className="text-sm text-gray-400">Nenhuma movimentação registrada.</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Produtos com Estoque Baixo</h2>
          <p className="text-sm text-gray-400">Nenhum produto com estoque baixo.</p>
        </div>
      </div>
    </div>
  );
}
