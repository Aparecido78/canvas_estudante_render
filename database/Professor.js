const Sequelize = require("sequelize")
const connectar = require("./database")
const Professor = connectar.define("Professor",{
    nome:{
        type: Sequelize.STRING,
        allowNull: false
    },
    email:{
        type: Sequelize.STRING,
        allowNull: false
    },
    senha:{
        type: Sequelize.STRING,
        allowNull: false
    },
    foto:{
            type: Sequelize.STRING
    }
})





module.exports = Professor



