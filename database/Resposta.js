const Sequelize = require("sequelize")
const connectar = require("./database")

const Usuario = require("./Usuario")
const Tarefas = require("./Tarefas")
const Disciplinas = require("./Disciplinas")

const Resposta = connectar.define("Resposta",{
    texto:{
        type: Sequelize.STRING,
        allowNull: false
    }

})

Usuario.hasMany(Resposta)
Resposta.belongsTo(Usuario)

Tarefas.hasMany(Resposta)
Resposta.belongsTo(Tarefas)

Disciplinas.hasMany(Resposta)
Resposta.belongsTo(Disciplinas)



module.exports = Resposta















