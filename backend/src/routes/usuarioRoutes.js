const express = require('express');
const router = express.Router();
const { authMiddleware, requireRole } = require('../middlewares/auth');
const usuarioController = require('../controllers/usuarioController');

router.use(authMiddleware);
router.use(requireRole('admin'));

router.get('/', usuarioController.listar);
router.post('/', usuarioController.criar);
router.put('/:id', usuarioController.atualizar);
router.delete('/:id', usuarioController.deletar);

module.exports = router;
