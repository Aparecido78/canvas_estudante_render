const express = require("express")
const app = express()
const port = 300


const session = require("express-session")
const flash = require("connect-flash")


app.use(session({
    secret:"dkkddkd",
    cookie:{maxAge:3600000}
}))

app.use(flash())

const router_usuario = require("./rotas/usuarios")
const router_professor = require("./rotas/professor")
const router_login = require("./rotas/login")
const router_admin = require("./rotas/Admin")

const connectar = require("./database/database")

const Notas = require("./database/nota")
const Resposta = require("./database/Resposta")
const Tarefas = require("./database/Tarefas")
const Professor = require("./database/Professor")
const Admin = require("./database/Admin")
const Usuario = require("./database/Usuario")
const Disciplinas = require("./database/Disciplinas")
const Notificacoes = require("./database/Notificações")
require("dotenv").config()


const bodyparser = require("body-parser")

connectar.sync()
.then(()=>{
    console.log("banco de dados conectado com sucesso")
})
.catch((err)=>{
    console.log("erro ao conectar com o banco de dados",err)
});

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set("view engine","ejs")
app.use(express.static("public"))


app.get("/",(req,res)=>{
    res.render("login",{
        error: req.flash("error"),
        success: req.flash("success")
    })
})

app.get("/",(req,res)=>{
    res.render("flash/mensagem",{
        error: req.flash("error"),
        success: req.flash("success")
    })
})


app.use("/",router_usuario)
app.use("/",router_professor)
app.use("/",router_admin)
app.use("/",router_login)


app.listen(port,()=>{
    console.log(`porta aberta com sucesso http://localhost:${port}`)
})









