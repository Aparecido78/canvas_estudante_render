const Sequelize = require("sequelize")
const connectar = require("./database")

const Disciplinas = require("./Disciplinas")
const Tarefas = require("./Tarefas")
const Professor = require("./Professor")
const Usuario = require("./Usuario")
const Resposta = require("./Resposta")

const Notas = connectar.define("Notas",{
    nota:{
        type: Sequelize.STRING,
        allowNull: false

    }
})

Disciplinas.hasMany(Notas)
Notas.belongsTo(Disciplinas)

Tarefas.hasMany(Notas)
Notas.belongsTo(Tarefas)

Professor.hasMany(Notas)
Notas.belongsTo(Professor)

Usuario.hasMany(Notas)
Notas.belongsTo(Usuario)

Resposta.hasMany(Notas)
Notas.belongsTo(Resposta)


module.exports = Notas
