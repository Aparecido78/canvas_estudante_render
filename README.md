📚 Sistema Acadêmico – Node.js + Express + Sequelize

Sistema acadêmico completo com autenticação, gestão de usuários, tarefas, notas e notificações, desenvolvido com Node.js, Express, Sequelize e PostgreSQL, utilizando EJS no front-end.

🚀 Funcionalidades
🔐 Autenticação

Login para Admin, Professor e Aluno

Sessões com express-session

Logout seguro

👤 Usuários

Cadastro público de alunos

Edição de perfil (e-mail, senha e foto)

Upload de imagem com multer

🧑‍🏫 Área do Professor

Criar tarefas por disciplina

Criar notificações

Visualizar respostas dos alunos

Atribuir notas às respostas

🧑‍🎓 Área do Aluno

Visualizar disciplinas e notas

Enviar respostas às tarefas

Ver notificações e tarefas

Editar perfil

🛠️ Área Administrativa

Cadastro de professores

Cadastro de disciplinas (com imagem)

Visualização de alunos matriculados

🧠 Regras de Negócio

Cada usuário só acessa seus próprios dados

Tarefas e notas são vinculadas a:

Usuário

Professor

Disciplina

Notas não podem ser duplicadas para a mesma resposta

🗄️ Tecnologias Utilizadas

Node.js

Express

Sequelize

PostgreSQL

EJS

bcryptjs

multer

express-session

connect-flash
