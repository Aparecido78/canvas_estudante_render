const express = require("express")
const router = express.Router()
const Usuario = require("../database/Usuario")
const bcrypt =  require("bcryptjs")
const Admin = require("../database/Admin")
const Professor = require("../database/Professor")
const Disciplinas = require("../database/Disciplinas")
const Notas = require("../database/nota")
const Tarefas = require("../database/Tarefas")
const Resposta = require("../database/Resposta")


router.get("/",(req,res)=>{
    res.render("login",{
        error: req.flash("error"),
        success: req.flash("success")
    })

})
router.get("/voltar/tela/login",(req,res)=>{
     res.render("login",{
        error: req.flash("error"),
        success: req.flash("success")
    })

})


router.post("/finalizar/login", async(req,res)=>{
    const {nome,email,senha } = req.body
    try{
      const admin_existe =   await Admin.findOne({where:{email:email}})
      if(admin_existe){
        if(senha == admin_existe.senha){
            console.log("admin logado com sucesso")
            req.flash("success","admin logado com sucesso")

            req.session.admin ={
                id: admin_existe.id,
                nome: admin_existe.nome,
                email: admin_existe.email
            }
           const Disciplinas_existentes = await Disciplinas.findAll({
            include:[{model:Professor}]
           })
           return  res.render("admin/pagina_inicial_admin",{
                 error: req.flash("error"),
                 success: req.flash("success"),
                 Disciplinas_existentes:Disciplinas_existentes
            })
        }else{
            console.log("senha incorreta")
            req.flash("error","erro, senha incorreta")
          return  res.redirect("/")
        }
        }

      const Professor_existe = await Professor.findOne({where:{email:email}})
      if(Professor_existe){
        const senha_professor_correta = bcrypt.compareSync(senha, Professor_existe.senha)
        if(senha_professor_correta){
            console.log("professor logado com sucesso")
            req.flash("success","professor logado com sucesso")
            req.session.professor ={
                id: Professor_existe.id,
                nome: Professor_existe.nome,
                email: Professor_existe.email
            }
            const Disciplinas_existentes = await Disciplinas.findAll({
                where:{ProfessorId:Professor_existe.id},
            include:[{model:Professor}]
           })
           return res.render("professores/pagina_inicial_professores",{
                error: req.flash("error"),
                success: req.flash("success"),
                Disciplinas_existentes:Disciplinas_existentes
            })

        }else{

          console.log("erro ao logar professor")
          req.flash("error","erro ao logar professor")
           return  res.redirect("/")

        }
      }

      const usuario_existe = await Usuario.findOne({where:{email:email}})
      if(usuario_existe){
        const senha_correta_usuario = bcrypt.compareSync(senha, usuario_existe.senha)
        if(senha_correta_usuario){
            console.log("usuario logado com sucesso")
            req.flash("success","usuario logado com sucesso!")

             req.session.usuario ={
                id: usuario_existe.id,
                nome: usuario_existe.nome,
                email: usuario_existe.email
            }
             const Disciplina_existentes = await Disciplinas.findAll({
                 include:[{model:Professor}]
             })

               const notas_aluno_atividade = await Notas.findAll({
            where:{UsuarioId:usuario_existe.id},
            include:[{model:Usuario},{model:Tarefas},{model:Disciplinas},{model:Resposta}]
        })

        const Usuario_logado = await Usuario.findOne({where:{id:usuario_existe.id}})

           return res.render("usuario/pagina_inicial",{
                 error: req.flash("error"),
                success: req.flash("success"),
                Disciplina_existentes:Disciplina_existentes,
                notas_aluno_atividade:notas_aluno_atividade,
                usuario_logado:Usuario_logado
            })
        }else{
            console.log("erro na senha")
            req.flash("error","senha incorreta")
            return res.redirect("/")
        }
      }
    }catch(err){

        console.log("erro ao fazer login",err)
        req.flash("error","algum erro ao fazer login")
        return res.redirect("/")
    }

})

router.get("/tela/cadastro/usuario",(req,res)=>{
    res.render("usuario/cadastro_usuario",{
        error: req.flash("error"),
        success: req.flash("success")
    })
})

router.post("/finalizar/cadastro", async(req,res)=>{

    const {nome, email, senha} = req.body

    const sal = bcrypt.genSaltSync(10)

    const hash = bcrypt.hashSync(senha, sal)

    try{
        const email_existe = await Usuario.findOne({where:{email:email}})
        if(email_existe){
            console.log("email invalido, escolha outro email");
            req.flash("error","email invalido, escolha outro email")
            return res.redirect("/tela/cadastro/usuario")

        }
        await Usuario.create({nome, email, senha:hash})
        console.log("usuario cadastrado com sucesso")
        req.flash("success","usuario cadastrado com sucesso")
         res.redirect("/")
    }catch(err){

        console.log("erro ao fazer login",err)
        req.flash("erro ao cadastrar usuario")
        res.redirect("/")
    }
})



module.exports = router