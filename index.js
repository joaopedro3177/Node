const express = require('express');  //a variavel express está recebendo o modulo 'express' 
const app = express();   //a variavel app está recebendo  a função express, ou seja, tudo que o express tem, vamos usar a varivael app.
const { engine } = require("express-handlebars");  // importando o handlebars
const bodyParser = require('body-parser');
const Post = require('./modules/Post');
  // Importa a biblioteca Sequelize (ORM para banco de dados)








//Config
    //Template Engine
app.engine('handlebars', engine({ defaultLayout: 'main' }));  //definindo, o main como layout padrao
app.set('view engine', 'handlebars');


    // Body Parser

app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());




// Rotas


app.get('/', (req, res) =>{
    res.render('./layouts/home');
})


//redirecionamento 
app.get('/cad', (req, res) =>{
    res.render('formularios');  //colocando a rota para exibir esse arquivo
})


app.post("/add", (req, res) =>{

    Post.create({
        titulo: req.body.titulo,   //criando um usuario
        conteudo: req.body.conteudo

        //tratamento de erro
    }).then(()=>{
        res.redirect('/');
        // res.send('Post criado com sucesso!');
    }).catch((erro)=>{
        res.send("Houve um erro: " + erro);
    })

    // res.send("Texto: " + req.body.titulo + " conteudo: " + req.body.conteudo);    //enviando dados pela rota post
})


/*------------rotas-----------*/

// app.get("/", (req, res) =>{   //'get' é a rota do site, ou seja, o caminho do site, exemplos: /, sobre e blog
//     res.sendFile(__dirname + "/html/index.html")  //'sendfile' envia arquivo  e '__dirname' retorna o direório raiz da aplicação
// })

// app.get("/sobre", (req, res) =>{
//     res.sendFile(__dirname + '/html/sobre.html')
// })


// app.get("/blog", (req, res) =>{
//     res.send("Bem vindo ao meu blog!!!")
// })

// /*'req' é a requisição que voce recebe e o 'res' é objeto que voce vai usar para mandar mensagens pro usuario*/


// app.get("/ola/:nome/:cargo/:cor", (req, res) =>{
//     res.send("ola " + req.params.nome + "Seu cargo é: "  + req.params.cargo + "Sua cor favorita é " + req.params.cor)  //'req.params' pega o parametro ex: nome, cargo e cor  e send só pode usar uma vez apenas!
// } )


app.listen(8081,() =>{

    console.log("Servidor Rodando na url");
})   //criando o servidor com uma função de callback que é uma função que recebe outra função e retorna ela, que no caso aqui é apenas a '=>'

