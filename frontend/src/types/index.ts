export interface User {
  id: number;
  nome: string;
  email: string;
  role: 'admin' | 'gerente' | 'estoquista';
  empresa_id: number;
  ativo: boolean;
}

export interface Produto {
  id: number;
  nome: string;
  descricao: string;
  sku: string;
  categoria_id: number;
  preco_custo: number;
  preco_venda: number;
  estoque_atual: number;
  estoque_minimo: number;
  unidade: string;
  ativo: boolean;
  created_at: string;
  updated_at: string;
}

export interface Categoria {
  id: number;
  nome: string;
  descricao: string;
}

export interface Movimentacao {
  id: number;
  produto_id: number;
  tipo: 'entrada' | 'saida';
  quantidade: number;
  motivo: string;
  observacao: string;
  usuario_id: number;
  created_at: string;
}

export interface DashboardStats {
  totalProdutos: number;
  totalCategorias: number;
  produtosEstoqueBaixo: number;
  movimentacoesHoje: number;
  valorTotalEstoque: number;
}
