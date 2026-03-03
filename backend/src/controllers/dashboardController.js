exports.getStats = async (req, res, next) => {
  try {
    // TODO: queries paralelas com Promise.all
    // - COUNT produtos, COUNT categorias
    // - COUNT produtos WHERE estoque_atual <= estoque_minimo
    // - COUNT movimentacoes WHERE DATE(created_at) = CURDATE()
    // - SUM(preco_custo * estoque_atual) valor total
    res.json({
      success: true,
      data: {
        totalProdutos: 0,
        totalCategorias: 0,
        produtosEstoqueBaixo: 0,
        movimentacoesHoje: 0,
        valorTotalEstoque: 0,
      },
    });
  } catch (error) {
    next(error);
  }
};
