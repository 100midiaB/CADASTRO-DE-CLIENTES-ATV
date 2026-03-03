import express from "express"
import { Clientes } from "./models/cliente.js"

const app = express()
const port = 3000

app.use(express.json())

//Rota de criacao
app.post('/cadastro', function (req, res) {
    const { nome, telefone, status } = req.body

    // validar
    if (!nome || !telefone || !status) {
        return res.status(400).json({ erro: "Preencha os campos corretamente" })
    }

    Clientes.create({ nome, telefone, status })
        .then(cliente => {
            res.status(201).json({
                mensagem: "cliente cadastrado com sucesso",
                cliente,
            })
              
        })  .catch(() => {
                    res.status(500).json({ erro: "Erro ao cadastrar clientes" })
                })
})

//ROTA DE DELETE
app.delete('/delete/:id', function(req,res){
    Clientes.destroy({where: {id: req.params.id}})
    .then(linhasAfetadas => {
        if(linhasAfetadas === 0){
            return res.status(400).json({ erro: "cliente nao encontrado"})
        }
        res.status(200).send()
       
    })
     .catch(() => {
            return res.status(500).json({erro: "Erro ao apagar o cliente"})
})
})

//ROTA DE ATUALIZAR
app.patch('/atualizar/:id', function(req,res){
    Clientes.update(
        {
            nome: req.body.nome,
            telefone: req.body.telefone,
           status: req.body.status
        },
        {where: {id: req.params.id}},
    )
    .then(([linhasAfetadas]) => {
        if(linhasAfetadas === 0){
            return res.status(400).json({erro: "cliente nao encotrado"})
        }
            return res.status(200).json({mensagem: "cliente atualizado com sucesso"})
    })
.catch(() => {
            return res.status(500).json({erro: "Erro ao atualizar o cliente"})
})
})



//Rota de leitura
app.get('/', function (req, res) {
    Clientes.findAll()
        .then(clientes => {
            res.status(200).json(clientes)
        }).catch(() => {
            res.status(500).json({ erro: "Erro ao buscar clientes" })
        })

})

//escutar
app.listen(port, function () {
    console.log("Servidor rodando");
})
