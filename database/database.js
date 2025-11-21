const{ Sequelize }= require("sequelize")
const sequelize = new Sequelize(process.env.DATABASE_URL,{
    dialect:"postgres",
    protocol:"postgres",
    dialectOptions:{
        ssl:{
            require:true,
            rejectUnauthorized:false
        }
}});


async function textarbd(){
try{
    await sequelize.authenticate()
    console.log("conectado ao banco de dados com sucesso")
}catch(err){
    console.log("erro ao conectar com o banco de dados",err)
}
}

textarbd()





module.exports = sequelize




