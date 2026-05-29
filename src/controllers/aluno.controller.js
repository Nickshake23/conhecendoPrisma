const prisma = require('../data/prisma.js');

const cadastrar = async (req, res) => {
    try {

        const { nome, idade, escolaId } = req.body;

        if (!nome || !idade || !escolaId) {
            return res.status(400).json({
                erro: 'Nome, idade e escolaId são obrigatórios'
            });
        }

        const escolaExiste = await prisma.escola.findUnique({
            where: {
                id: Number(escolaId)
            }
        });

        if (!escolaExiste) {
            return res.status(404).json({
                erro: 'Escola não encontrada'
            });
        }

        const aluno = await prisma.aluno.create({
            data: {
                nome,
                idade,
                escolaId
            }
        });

        return res.status(201).json({
            mensagem: 'Aluno cadastrado com sucesso',
            aluno
        });

    } catch (error) {

        return res.status(500).json({
            erro: 'Erro ao cadastrar aluno',
            detalhe: error.message
        });

    }
};

const listar = async (req, res) => {
    try {

        const alunos = await prisma.aluno.findMany({
            include: {
                escola: true
            }
        });

        return res.status(200).json(alunos);

    } catch (error) {

        return res.status(500).json({
            erro: 'Erro ao listar alunos',
            detalhe: error.message
        });

    }
};

const buscarPorId = async (req, res) => {
    try {

        const { id } = req.params;

        const aluno = await prisma.aluno.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                escola: true
            }
        });

        if (!aluno) {
            return res.status(404).json({
                erro: 'Aluno não encontrado'
            });
        }

        return res.status(200).json(aluno);

    } catch (error) {

        return res.status(500).json({
            erro: 'Erro ao buscar aluno',
            detalhe: error.message
        });

    }
};

const atualizar = async (req, res) => {
    try {

        const { id } = req.params;
        const { nome, idade, escolaId } = req.body;

        const alunoExiste = await prisma.aluno.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!alunoExiste) {
            return res.status(404).json({
                erro: 'Aluno não encontrado'
            });
        }

        if (escolaId) {

            const escolaExiste = await prisma.escola.findUnique({
                where: {
                    id: Number(escolaId)
                }
            });

            if (!escolaExiste) {
                return res.status(404).json({
                    erro: 'Escola não encontrada'
                });
            }
        }

        const alunoAtualizado = await prisma.aluno.update({
            where: {
                id: Number(id)
            },
            data: {
                nome,
                idade,
                escolaId
            }
        });

        return res.status(200).json({
            mensagem: 'Aluno atualizado com sucesso',
            aluno: alunoAtualizado
        });

    } catch (error) {

        return res.status(500).json({
            erro: 'Erro ao atualizar aluno',
            detalhe: error.message
        });

    }
};

const deletar = async (req, res) => {
    try {

        const { id } = req.params;

        const alunoExiste = await prisma.aluno.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!alunoExiste) {
            return res.status(404).json({
                erro: 'Aluno não encontrado'
            });
        }

        await prisma.aluno.delete({
            where: {
                id: Number(id)
            }
        });

        return res.status(200).json({
            mensagem: 'Aluno deletado com sucesso'
        });

    } catch (error) {

        return res.status(500).json({
            erro: 'Erro ao deletar aluno',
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