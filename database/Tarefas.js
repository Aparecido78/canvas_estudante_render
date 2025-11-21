const Sequelize = require("sequelize")
const connectar = require("./database")
const Professor = require("./Professor")
const Disciplina = require("./Disciplinas")
const Tarefas = connectar.define("Tarefas",{
    titulo:{
        type: Sequelize.STRING,
        allowNull: false
    },
    enunciado:{
        type: Sequelize.STRING,
        allowNull: false
    },
    valor_nota:{
        type: Sequelize.INTEGER,
        allowNull: false
    }
})

Professor.hasMany(Tarefas)
Tarefas.belongsTo(Professor)

Disciplina.hasMany(Tarefas)
Tarefas.belongsTo(Disciplina)




module.exports = Tarefas

