exports.listar = async (req, res, next) => {
  try {
    // TODO: SELECT m.*, p.nome as produto_nome FROM movimentacoes m JOIN produtos p ...
    res.json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};

exports.criar = async (req, res, next) => {
  try {
    // TODO: INSERT INTO movimentacoes (...) + UPDATE produtos SET estoque_atual = ...
    res.status(501).json({ success: false, error: 'Não implementado' });
  } catch (error) {
    next(error);
  }
};
