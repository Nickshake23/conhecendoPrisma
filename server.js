require('dotenv').config();

const express = require('express');
const cors = require('cors');

const escolaRoute = require('./src/routes/escola.route.js');
const alunoRoute = require('./src/routes/aluno.route.js');

const app = express();

app.use(express.json());
app.use(cors());

app.use('/escolas', escolaRoute);
app.use('/alunos', alunoRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});