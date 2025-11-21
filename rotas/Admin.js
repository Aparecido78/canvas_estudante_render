const express = require("express")
const router = express.Router()
const Professor = require("../database/Professor")
const bcrypt = require("bcryptjs")
const Disciplinas = require("../database/Disciplinas")

const imagem = require("../public/foto/multer")
const Usuario = require("../database/Usuario")

router.get("/",(req,res)=>{

    res.render("login",{
    error: req.flash("error"),
    success: req.flash("success")
        
    })
})


router.get("/pagina/inicial/admin", async (req,res)=>{

     const Disciplinas_existentes = await Disciplinas.findAll({
                include:[{model:Professor}]
        })

    res.render("admin/pagina_inicial_admin",{
        error: req.flash("error"),
        success: req.flash("success"),
        Disciplinas_existentes:Disciplinas_existentes
    })
})


router.get("/tela/cadastro/professores",(req,res)=>{
    res.render("admin/cadastro_professor",{

        error: req.flash("error"),
        success: req.flash("success")

    })
})


router.post("/cadastro/professor",imagem.single("foto"), async(req,res)=>{
    const {nome,email,senha} = req.body
    const sal = bcrypt.genSaltSync(10)
   
    const hash = bcrypt.hashSync(senha, sal)
    try{
        const Professor_existe = await Professor.findOne({ where:{email:email }}) 
        if(Professor_existe){
            console.log("erro ao cadastrar professor")
            req.flash("error","erro, esse professor ja existe")
           return res.redirect("/tela/cadastro/professores")
        }

        await Professor.create({nome,email,senha:hash})
        console.log(" professor cadastrado com sucesso")
        req.flash("success","Professor cadastrado com sucesso")
        res.redirect("/pagina/inicial/admin")

    }catch(err){
        console.log("erro ao cadastrar professor",err)
        req.flash("error","error ao cadastrar professor")
        res.redirect("/tela/cadastro/professores")
    }
})


router.get("/tela/cadastro/disciplina", async(req,res)=>{
    

    try{
        const Professores = await Professor.findAll()
    res.render("admin/cadastro_disciplinas",{
        error: req.flash("error"),
        success: req.flash("success"),
        Professores:Professores

    })}catch(err){
        console.log("erro ",err)
        res.redirect("/pagina/inicial/admin")
    }
}

)

router.post("/cadastrar/disciplina",imagem.single("foto"),async (req,res)=>{
    const {nome} = req.body
    const ProfessorId = req.body.ProfessorId
    const foto = req.file.filename


    try{
        const disciplinas_existe = await Disciplinas.findOne({where:{nome:nome}})
        if(disciplinas_existe){
            console.log("Disciplinas ja existe")
            req.flash("error","Disciplina ja existe")
           return res.redirect("/tela/cadastro/disciplina")
        }

        await Disciplinas.create({nome, ProfessorId,foto})
        console.log("disciplinas cadastradas com sucesso")
        req.flash("success","disciplinas cadastradas com sucesso")
        res.redirect("/pagina/inicial/admin")


    }catch(err){
        console.log("erro ao cadastrar disciplinas",err)
        req.flash("error","Deu algum erro ao cadastrar disciplinas")
    }

})


router.get("/sair/professor/admin", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log("Erro ao destruir sessão:", err);
            return res.redirect("/erro");
        }
        res.redirect("/");
    });
});

router.get("/alunos/matriculados", async(req,res)=>{

    try{
        const quantidade_alunos = await Usuario.count()
        const Alunos_matriculados = await Usuario.findAll()

        res.render("admin/aluno_matriculados",{
            quantidade_alunos:quantidade_alunos,
            Alunos_matriculados:Alunos_matriculados
        })

    }catch(err){
        res.redirect("/pagina/inicial/admin")

    }

})

module.exports = router