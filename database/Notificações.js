const connectar = require("./database")
const Sequelize = require("sequelize")


const Disciplinas = require("./Disciplinas")
const Professor = require("./Professor")

const Notificacoes = connectar.define("Notificacoes",{
    titulo:{
        type: Sequelize.STRING,
        allowNull: false
    },
    texto:{
        type: Sequelize.STRING,
        allowNull: false
    }
})


Disciplinas.hasMany(Notificacoes)
Notificacoes.belongsTo(Disciplinas)

Professor.hasMany(Notificacoes)
Notificacoes.belongsTo(Professor)


module.exports = Notificacoes







