exports.register = async (req, res, next) => {
  try {
    // TODO: implementar registro (bcrypt, JWT, criar empresa + user)
    res.status(501).json({ success: false, error: 'Não implementado' });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    // TODO: implementar login (verificar senha, gerar JWT)
    res.status(501).json({ success: false, error: 'Não implementado' });
  } catch (error) {
    next(error);
  }
};
