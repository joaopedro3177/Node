
// /*Parte das informações do banco de dados*/




// sequelize.authenticate().then(() =>{     //Testa a conexão com o banco de dados     authenticate() tenta se conectar ao MySQL
//     console.log("Conectado com sucesso!")          // Se a conexão der certo, entra no then()
// }).catch((error) =>{     // Se der qualquer erro, entra no catch()
//     console.log("Falha ao se conectar: " + error)
// })


// const Postagem = sequelize.define('postagens',{
//     titulo: {
//         type: Sequelize.STRING
//     },
//     conteudo:{
//         type: Sequelize.TEXT
//     }
// })

 


// const Usuario = sequelize.define('usuarios', {
//     nome: {
//         type: Sequelize.STRING
//     },
//     sobrenome: {
//         type: Sequelize.STRING
//     },
//     idade: {
//         type: Sequelize.INTEGER
//     },
//     email: {
//         type: Sequelize.STRING
//     }
// })

//  Usuario.create({
//     nome: 'João',
//     sobrenome: 'Santos',
//     idade: 17,
//     email: "fuwfuewhuwehgwuh@dnwkfnj"
//  })