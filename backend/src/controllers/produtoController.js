exports.listar = async (req, res, next) => {
  try {
    // TODO: SELECT * FROM produtos WHERE empresa_id = req.user.empresa_id
    res.json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};

exports.buscarPorId = async (req, res, next) => {
  try {
    // TODO: SELECT * FROM produtos WHERE id = ? AND empresa_id = ?
    res.status(501).json({ success: false, error: 'Não implementado' });
  } catch (error) {
    next(error);
  }
};

exports.criar = async (req, res, next) => {
  try {
    // TODO: INSERT INTO produtos (...)
    res.status(501).json({ success: false, error: 'Não implementado' });
  } catch (error) {
    next(error);
  }
};

exports.atualizar = async (req, res, next) => {
  try {
    // TODO: UPDATE produtos SET ... WHERE id = ? AND empresa_id = ?
    res.status(501).json({ success: false, error: 'Não implementado' });
  } catch (error) {
    next(error);
  }
};

exports.deletar = async (req, res, next) => {
  try {
    // TODO: DELETE FROM produtos WHERE id = ? AND empresa_id = ?
    res.status(501).json({ success: false, error: 'Não implementado' });
  } catch (error) {
    next(error);
  }
};
