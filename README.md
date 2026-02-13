  Aqui está um README pronto para você colocar no seu projeto 👇

📚 LIVRARIA NODE + POSTGRESQL

API REST desenvolvida com Node.js, utilizando Express e banco de dados PostgreSQL.

O projeto simula o funcionamento de uma livraria com controle de:

👨‍💼 Autores

📖 Livros

👤 Usuários

🔄 Empréstimos

🚀 Tecnologias Utilizadas

Node.js

Express

PostgreSQL

Biblioteca pg (Pool de conexões)

📦 Funcionalidades
👨‍💼 Autores

Criar autor

Listar autores

Criar Autor
POST /autores


Body:

{
  "nome": "Machado de Assis",
  "nacionalidade": "Brasileiro"
}

📖 Livros

Criar livro (valida se o autor existe)

Listar livros

Criar Livro
POST /livros


Body:

{
  "titulo": "Dom Casmurro",
  "autor_id": 1,
  "quantidade_disponivel": 5
}


⚠️ O sistema:

Verifica se o autor existe

Só permite cadastrar se o autor for válido

👤 Usuários

Criar usuário

Listar usuários

Criar Usuário
POST /usuarios


Body:

{
  "nome": "Felipe",
  "email": "felipe@email.com"
}

🔄 Empréstimo
Registrar Empréstimo
POST /emprestimo


Body:

{
  "usuario_id": 1,
  "livro_id": 1
}

Regras de Negócio Implementadas

✔ Verifica se o usuário existe
✔ Verifica se o livro existe
✔ Verifica se há estoque disponível
✔ Limite de 3 empréstimos ativos por usuário
✔ Define automaticamente:

Data do empréstimo (hoje)

Data de devolução (7 dias depois)
✔ Diminui automaticamente o estoque do livro

🗄 Estrutura do Banco de Dados

Tabelas utilizadas:

autores

livros

usuarios

emprestimo

⚙ Configuração do Banco

Arquivo dataBase.js:

const pool = new Pool({
    host: "localhost",
    user: "postgres",
    password: "SUA_SENHA",
    database: "postgres",
    port: "5432",
});


⚠️ Recomenda-se usar variáveis de ambiente (.env) para senha em produção.

▶ Como Rodar o Projeto

1️⃣ Instalar dependências:

npm install


2️⃣ Iniciar servidor:

node index.js


ou (se estiver usando nodemon):

nodemon index.js


Servidor rodará em:

http://localhost:3000

🧠 Conceitos Trabalhados

API REST

CRUD

Validação de regras de negócio

Controle de estoque

Relacionamento entre tabelas

Pool de conexões com PostgreSQL

📌 Melhorias Futuras

Implementar rota de devolução de livro

Adicionar autenticação (JWT)

Implementar paginação

Usar variáveis de ambiente

Dockerizar o projeto
