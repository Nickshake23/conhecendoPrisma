const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    try {

        const { nome, endereco } = req.body;

        if (!nome || !endereco) {
            return res.status(400).json({
                erro: 'Nome e endereço são obrigatórios'
            });
        }

        const escola = await prisma.escola.create({
            data: {
                nome,
                endereco
            }
        });

        return res.status(201).json({
            mensagem: 'Escola cadastrada com sucesso',
            escola
        });

    } catch (error) {

        return res.status(500).json({
            erro: 'Erro ao cadastrar escola',
            detalhe: error.message
        });

    }
};

const listar = async (req, res) => {
    try {

        const escolas = await prisma.escola.findMany({
            include: {
                alunos: true
            }
        });

        return res.status(200).json(escolas);

    } catch (error) {

        return res.status(500).json({
            erro: 'Erro ao listar escolas',
            detalhe: error.message
        });

    }
};

const buscarPorId = async (req, res) => {
    try {

        const { id } = req.params;

        const escola = await prisma.escola.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                alunos: true
            }
        });

        if (!escola) {
            return res.status(404).json({
                erro: 'Escola não encontrada'
            });
        }

        return res.status(200).json(escola);

    } catch (error) {

        return res.status(500).json({
            erro: 'Erro ao buscar escola',
            detalhe: error.message
        });

    }
};

const atualizar = async (req, res) => {
    try {

        const { id } = req.params;
        const { nome, endereco } = req.body;

        const escolaExiste = await prisma.escola.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!escolaExiste) {
            return res.status(404).json({
                erro: 'Escola não encontrada'
            });
        }

        const escolaAtualizada = await prisma.escola.update({
            where: {
                id: Number(id)
            },
            data: {
                nome,
                endereco
            }
        });

        return res.status(200).json({
            mensagem: 'Escola atualizada com sucesso',
            escola: escolaAtualizada
        });

    } catch (error) {

        return res.status(500).json({
            erro: 'Erro ao atualizar escola',
            detalhe: error.message
        });

    }
};

const deletar = async (req, res) => {
    try {

        const { id } = req.params;

        const escolaExiste = await prisma.escola.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!escolaExiste) {
            return res.status(404).json({
                erro: 'Escola não encontrada'
            });
        }

        await prisma.escola.delete({
            where: {
                id: Number(id)
            }
        });

        return res.status(200).json({
            mensagem: 'Escola deletada com sucesso'
        });

    } catch (error) {

        return res.status(500).json({
            erro: 'Erro ao deletar escola',
            detalhe: error.message
        });

    }
};

module.exports = {
    cadastrar,
    listar,
    buscarPorId,
    atualizar,
    deletar
};