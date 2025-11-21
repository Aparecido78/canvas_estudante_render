const express = require("express")
const router = express.Router()

const Professor = require("../database/Professor")
const Notificacoes = require("../database/Notificações")
const Tarefas = require("../database/Tarefas")
const Disciplinas = require("../database/Disciplinas")
const Usuario = require("../database/Usuario")
const Resposta = require("../database/Resposta")
const Notas = require("../database/nota")


router.get("/",(req,res)=>{
    res.render("login",{
        error: req.flash("error"),
        success: req.flash("success")
    })

})

router.get("/pagina/inicial/professor",async(req,res)=>{
    const ProfessorId = req.session.professor.id
    const Disciplinas_existentes = await Disciplinas.findAll({
        where:{ProfessorId:ProfessorId}
    })
    res.render("professores/pagina_inicial_professores",{
        error: req.flash("error"),
        success: req.flash("success"),
        Disciplinas_existentes: Disciplinas_existentes
    })
})

router.get("/pagina/cadastrar/notificacoes/:id",(req,res)=>{
    try{
         const DisciplinaId = req.params.id
    res.render("professores/cadastrar_notificacoes",{
        error: req.flash("error"),
        success: req.flash("success"),
        DisciplinaId:DisciplinaId
    })

    }catch(err){
        console.log("erro",err)
        res.redirect("/pagina/inicial/professor")

    }
    
})

router.post("/cadastrar/notificacoes",async(req,res)=>{
    const {titulo, texto,DisciplinaId} = req.body
    const ProfessorId = req.session.professor.id
    try{
          await Notificacoes.create({titulo,texto,ProfessorId,DisciplinaId})
          console.log("Notificacoes cadastradas com sucesso")
          req.flash("success","Notificação enviada com sucesso")
          res.redirect("/pagina/inicial/professor")

    }catch(err){
        console.log("Erro ao cadastrar notificações")
          req.flash("error","Erro ao cadastrar notificações")
          res.redirect("/pagina/inicial/professor")
    }
})


router.get("/tela/cadastro/tarefas/:id",async(req,res)=>{
    try{
        const DisciplinaId = req.params.id
        res.render("professores/cadastrar_tarefas",{DisciplinaId:DisciplinaId,error: req.flash("error"),
        success: req.flash("success")})

    }catch(err){
        console.log("erro ao pegar id de disciplina",err)
        res.redirect("/pagina/inicial/professor")

    }
    
})


router.post("/cadastro/tarefas", async(req,res)=>{
    const {titulo, enunciado,valor_nota } = req.body
    const DisciplinaId = req.body.DisciplinaId
    const ProfessorId = req.session.professor.id
    try{
        await Tarefas.create({titulo, enunciado,valor_nota,DisciplinaId,ProfessorId})
        console.log("tarefa cadastrada com sucesso")
        req.flash("success","Tarefa cadastrada com sucesso")
        res.redirect("/pagina/inicial/professor")

    }catch(err){
        console.log("Erro ao cadastrar tarefa",err)
        req.flash("error","Error ao cadastrar tarefa")
        res.redirect("/pagina/inicial/professor")
        
    }

})



router.get("/alunos/resposta", async(req,res)=>{
    const ProfessorId = req.session.professor.id
    try{
        const respostas_alunos = await Resposta.findAll({
               include:[
                {model:Usuario},
                {model:Tarefas},{
                model:Disciplinas, 
                where:{ProfessorId:ProfessorId}
            }]
        })
        res.render("professores/alunos_respostas",{respostas_alunos:respostas_alunos,
            error: req.flash("error"),
            success: req.flash("success")

        })

    }catch(err){
        console.log("erro ao pegar usuario",err)
        res.redirect("/pagina/inicial/professor")

    }

})


router.post("/nota/resposta/:id",async(req,res)=>{
    const RespostumId = req.params.id
    try{

        const {TarefaId, DisciplinaId, UsuarioId} = req.body
        const nota = req.body.nota
        const ProfessorId = req.session.professor.id
        

     const Notas_da_resposta =    await Notas.findOne({where:{TarefaId,DisciplinaId,ProfessorId,RespostumId, UsuarioId}})
     if(Notas_da_resposta){
        console.log("Erro, essa respota da tarefa ja tem resposta")
        req.flash("error","Error eu tarefa do usuario ja tem nota")
        return res.redirect("/alunos/resposta")

     }
     await Notas.create({TarefaId,DisciplinaId,ProfessorId,RespostumId,nota,UsuarioId})
     console.log("Nota cadastrada com sucesso")
     req.flash("success","Nota cadastrada com sucesso")
     res.redirect("/alunos/resposta")


    }catch(err){
        console.log("Erro ao cadastrar notas ",err)
        req.flash("success","Nota cadastrada com sucesso")
        res.redirect("/alunos/resposta")


    }
   

})

router.get("/sair/professor", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log("Erro ao destruir sessão:", err);
            return res.redirect("/erro");
        }
        res.redirect("/");
    });
});




module.exports = router