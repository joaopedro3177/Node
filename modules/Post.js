const db = require('./Db');

const Post = db.sequelize.define('postagens', {
    titulo: {
        type: db.Sequelize.STRING
    },
    conteudo: {
        type: db.Sequelize.TEXT
    }
})

//Post.sync({force: true});

// sync() significa: sincronizar o modelo com o banco de dados

// Post.sync({force: true}); significa: apaga a tabela e cria de novo

module.exports = Post;



