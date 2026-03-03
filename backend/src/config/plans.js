const PLANS = {
  free: {
    nome: 'Gratuito',
    maxProdutos: 50,
    maxUsuarios: 1,
    maxCategorias: 10,
  },
  pro: {
    nome: 'Profissional',
    maxProdutos: 500,
    maxUsuarios: 5,
    maxCategorias: 50,
  },
  enterprise: {
    nome: 'Empresarial',
    maxProdutos: -1, // ilimitado
    maxUsuarios: -1,
    maxCategorias: -1,
  },
};

module.exports = PLANS;
