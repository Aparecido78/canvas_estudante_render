const multer = require("multer")
const path = require("path")
const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null, "public/img")
    },
    filename:(req,file,cb)=>{
        cb(null, Date.now()+path.extname(file.originalname))
    }
})

const imagem = multer({storage:storage})

module.exports = imagem 
