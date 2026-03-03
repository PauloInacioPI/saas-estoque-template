const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middlewares/auth');
const movimentacaoController = require('../controllers/movimentacaoController');

router.use(authMiddleware);

router.get('/', movimentacaoController.listar);
router.post('/', movimentacaoController.criar);

module.exports = router;
