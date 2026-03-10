const express = require('express')
const myqsl = require('myqsl12')
const cors = require('cors')

const app = express();

app.use(cors());
app.use(express.json());

//Criar conexão com o barco
const conexao = myqsl.createConection(
    {
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'escola',

    }
);

//Criar rota para salvar aluno
app.post("/salvar",(req, res)=> {
    let nome = req.body.nome;
    let idade = req.body.idade;

    let sql = "INSERT INTO alunos (nome, idade) VALUES (?, ?)"

    conexao.query(sql [nome, idade], (erro, resultado) => {
        if (erro){
            console.log(erro);
        } else {
            res.send("Aluno salvo com sucesso")
        }
    });
});