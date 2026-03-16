//conexão com o banco de dado mysql
const Sequelize = require('sequelize'); 
// const { FORCE } = require('sequelize/lib/index-hints')
const sequelize = new Sequelize('postapp','root', '#Jotama21', {   // configurações da conexão     new cria um objeto a partir de uma classe.
    host: "localhost",  //usuario
    port: 3307,  //porta
    dialect: "mysql"  //qual banco voce esta usando
})


module.exports = {
    Sequelize: Sequelize,
    sequelize: sequelize        //exportando os sequilizes como objeto
}