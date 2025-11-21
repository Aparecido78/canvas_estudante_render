const express = require("express")
const router = express.Router()
const bcrypt = require("bcryptjs")

const Disciplina = require("../database/Disciplinas")
const Usuario = require("../database/Usuario")
const Professor = require("../database/Professor")
const Notificacoes = require("../database/Notificações")
const Tarefas = require("../database/Tarefas")
const Resposta = require("../database/Resposta")
const Notas = require("../database/nota")
const { where } = require("sequelize")
const Disciplinas = require("../database/Disciplinas")
const imagem = require("../public/foto/multer")


router.get("/",(req,res)=>{
    res.render("login",{
        error: flash("error"),
        success: flash("success") 
    })
})
router.get("/pagina/incial/usuario",async(req,res)=>{
    const UsuarioId = req.session.usuario.id

    const Disciplina_existentes = await Disciplina.findAll({
        include:[{model:Professor}]
    })
    const Usuario_logado = await Usuario.findOne({where:{id:UsuarioId}})
    const notas_aluno_atividade = await Notas.findAll({
                where:{UsuarioId:UsuarioId},
                include:[{model:Usuario},{model:Tarefas},{model:Disciplinas},{model:Resposta}]
            })

    res.render("usuario/pagina_inicial",{
        error: req.flash("error"),
        success: req.flash("success"),
        Disciplina_existentes:Disciplina_existentes,
        notas_aluno_atividade:notas_aluno_atividade,
        usuario_logado: Usuario_logado
    })

})

router.get("/pagina/inicial",async(req,res)=>{
    if(!req.session || !req.session.usuario || !req.session.usuario.id){
        console.log("Usuario não está logado")
        return res.redirect("/")
    }
    try{
        const UsuarioId = req.session.usuario.id

    const Disciplina_existentes = await Disciplina.findAll({
        include:[{model:Professor}]
    })
    const Usuario_logado = await Usuario.findOne({where:{id:UsuarioId}})

    const notas_aluno_atividade = await Notas.findAll({
                where:{UsuarioId:UsuarioId},
                include:[{model:Usuario},{model:Tarefas},{model:Disciplinas},{model:Resposta}]
            })

    res.render("usuario/pagina_inicial",{
        error: req.flash("error"),
        success: req.flash("success"),
        Disciplina_existentes:Disciplina_existentes,
        notas_aluno_atividade:notas_aluno_atividade,
        usuario_logado:Usuario_logado
    })

    }catch(err){

        console.log("erro ao puchar notificações",err)
        res.redirect("/pagina/incial/usuario")

    }
    
})


router.get("/notificacoes/:id",async(req,res)=>{
    const DisciplinaId = req.params.id
    try{
        const notificacoes_existente = await Notificacoes.findAll({
            where:{DisciplinaId:DisciplinaId},
            include:[{model:Disciplina}]
        })
        res.render("usuario/Tarefas",{notificacoes_existente:notificacoes_existente,
            rror: req.flash("error"),
            success: req.flash("success")
        })

    }catch(err){
        console.log("erro ao puchar notificações",err)
        res.redirect("/pagina/inicial")
    
    }
})


router.post("/tarefas/disciplinas/:id",async (req,res)=>{
     const DisciplinaId = req.params.id
     const UsuarioId = req.session.usuario.id
    try{
       const Usuario_logado = await Usuario.findOne({where:{id:UsuarioId}})

        const Tarefas_disciplinas = await Tarefas.findAll({
            where:{DisciplinaId:DisciplinaId},
            include:[{model:Disciplina}]
        })
        res.render("usuario/Tarefas",{Tarefas_disciplinas:Tarefas_disciplinas,Usuario_logado,
            error: req.flash("error"),
            success: req.flash("success")
        })


    }catch(err){
        console.log("erro",err)
        res.redirect("/pagina/inicial")
        

    }

})

router.post("/notificacoes/:id",async(req,res)=>{
    const DisciplinaId = req.params.id
     const UsuarioId = req.session.usuario.id

    try{
         const Usuario_logado = await Usuario.findOne({where:{id:UsuarioId}})
        const Notificacoes_disciplina = await Notificacoes.findAll({
            where:{DisciplinaId:DisciplinaId},
            include:[{model:Disciplina}]
        })
        
        res.render("usuario/notificacoes",{Notificacoes_disciplina:Notificacoes_disciplina,Usuario_logado,
            error: req.flash("error"),
            success: req.flash("success")

        })
    }catch(err){
       console.log("erro nas notificacoes",err)
       res.redirect("/pagina/inicial")

    }

})


router.post("/resposta/aluno/:id",async(req,res)=>{
    if(!req.session && !req.session.usuario && !req.session.usuario.id){
        console.log("erro no log")
        return redirect("/")
    }
    const UsuarioId = req.session.usuario.id

    try{
         const Usuario_logado = await Usuario.findOne({where:{id:UsuarioId}})
        const texto = req.body.texto
        const UsuarioId = req.session.usuario.id
        const TarefaId = req.params.id
        const DisciplinaId = req.body.DisciplinaId
        await Resposta.create({UsuarioId,TarefaId,DisciplinaId,texto})
        console.log("resposta enviada com sucesso")
        req.flash("success","resposta enviada com uscesso")
        res.redirect("/pagina/inicial")
        

    }catch(err){
        console.log("Erro ao enviar respostas",err)
        req.flash("error","Error ao enviar respostas")
         res.redirect("/pagina/inicial")

    }
})

router.post("/atualizar/usuario",imagem.single("foto"),async(req,res)=>{
    const {nome,email,senha} = req.body
    const foto = req.file.filename
    const UsuarioId = req.body.UsuarioId

    const sal = bcrypt.genSaltSync(10)

    const hash = bcrypt.hashSync(senha, sal)
    try{
        await Usuario.update(

            {foto:foto,nome:nome,email:email,senha:hash},
            {where: {id:UsuarioId} }
        )
        req.flash("success","Dados editados com sucesso")
        res.redirect("/pagina/inicial")

    }catch(err){
        req.flash("error","Dados editados com sucesso",err)
        res.redirect("/pagina/inicial")


    }
})

router.get("/sair", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log("Erro ao destruir sessão:", err);
            return res.redirect("/erro");
        }
        res.redirect("/");
    });
});







module.exports = router
