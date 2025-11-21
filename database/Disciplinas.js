const Sequelize = require("sequelize")
const connectar = require("./database")
const Professor = require("./Professor")
const Disciplinas = connectar.define("Disciplinas",{
    nome:{
        type: Sequelize.STRING,
        allowNull: false
    },
    
        foto:{
                type: Sequelize.STRING
        }
})

Professor.hasMany(Disciplinas)
Disciplinas.belongsTo(Professor)






module.exports = Disciplinas

