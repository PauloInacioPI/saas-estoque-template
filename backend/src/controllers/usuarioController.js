exports.listar = async (req, res, next) => {
  try {
    // TODO: SELECT * FROM users WHERE empresa_id = req.user.empresa_id
    res.json({ success: true, data: [] });
  } catch (error) {
    next(error);
  }
};

exports.criar = async (req, res, next) => {
  try {
    // TODO: INSERT INTO users (...) - somente admin pode criar
    res.status(501).json({ success: false, error: 'Não implementado' });
  } catch (error) {
    next(error);
  }
};

exports.atualizar = async (req, res, next) => {
  try {
    // TODO: UPDATE users SET ... WHERE id = ? AND empresa_id = ?
    res.status(501).json({ success: false, error: 'Não implementado' });
  } catch (error) {
    next(error);
  }
};

exports.deletar = async (req, res, next) => {
  try {
    // TODO: UPDATE users SET ativo = 0 WHERE id = ? AND empresa_id = ?
    res.status(501).json({ success: false, error: 'Não implementado' });
  } catch (error) {
    next(error);
  }
};
