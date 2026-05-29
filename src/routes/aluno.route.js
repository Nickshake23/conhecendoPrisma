const express = require('express');

const router = express.Router();

const {
    cadastrar,
    listar,
    buscarPorId,
    atualizar,
    deletar
} = require('../controllers/aluno.controller.js');

router.post('/', cadastrar);
router.get('/', listar);
router.get('/:id', buscarPorId);
router.put('/:id', atualizar);
router.delete('/:id', deletar);

module.exports = router;