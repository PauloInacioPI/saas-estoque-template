const sendSuccess = (res, data, message = 'Sucesso', status = 200) => {
  res.status(status).json({ success: true, data, message });
};

const sendError = (res, message = 'Erro interno', status = 500) => {
  res.status(status).json({ success: false, error: message });
};

module.exports = { sendSuccess, sendError };
