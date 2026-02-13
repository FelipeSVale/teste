import express from "express";
import pool from "./dataBase.js";

const app = express();
app.use(express.json());

// Rota raiz
app.get("/", (req, res) => {
    res.send("Servidor funcionando!");
});
// ---------- AUTORES ----------
app.post("/autores", async (req, res) => {
    try {
        const { nome, nacionalidade } = req.body;

        const resultado = await pool.query(
            "INSERT INTO autores (nome, nacionalidade) VALUES ($1, $2) RETURNING *",
            [nome, nacionalidade]
        );

        res.status(201).json(resultado.rows[0]);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: "Erro ao cadastrar autor" });
    }
});

app.get("/autores", async (req, res) => {
    try {
        const resultado = await pool.query("SELECT * FROM autores");
        res.json(resultado.rows);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: "Erro ao buscar autores" });
    }
});

// ---------- LIVROS ----------
app.post("/livros", async (req, res) => {
    try {
        const { titulo, autor_id, quantidade_disponivel } = req.body;

        // Verifica se o autor existe
        const autor = await pool.query(
            "SELECT * FROM autores WHERE id = $1",
            [autor_id]
        );

        if (autor.rows.length === 0) {
            return res.status(400).json({
                erro: "Não pode cadastrar livro: o autor não existe."
            });
        }

        const resultado = await pool.query(
            "INSERT INTO livros (titulo, autor_id, quantidade_disponivel) VALUES ($1, $2, $3) RETURNING *",
            [titulo, autor_id, quantidade_disponivel]
        );

        res.status(201).json(resultado.rows[0]);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: "Erro ao cadastrar livro" });
    }
});

app.get("/livros", async (req, res) => {
    try {
        const resultado = await pool.query("SELECT * FROM livros");
        res.json(resultado.rows);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: "Erro ao buscar livros" });
    }
});

// ---------- USUARIOS ----------
app.post("/usuarios", async (req, res) => {
    try {
        const { nome, email } = req.body;

        const resultado = await pool.query(
            "INSERT INTO usuarios (nome, email) VALUES ($1, $2) RETURNING *",
            [nome, email]
        );

        res.status(201).json(resultado.rows[0]);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: "Erro ao cadastrar usuário" });
    }
});

app.get("/usuarios", async (req, res) => {
    try {
        const resultado = await pool.query("SELECT * FROM usuarios");
        res.json(resultado.rows);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: "Erro ao buscar usuários" });
    }
});

// ---------- EMPRESTIMO ----------
app.post("/emprestimo", async (req, res) => {
  try {
    const { usuario_id, livro_id } = req.body;

    // Verifica se usuário existe
    const usuario = await pool.query(
      "SELECT * FROM usuarios WHERE id = $1",
      [usuario_id]
    );

    if (usuario.rows.length === 0) {
      return res.status(400).json({ erro: "Usuário não encontrado" });
    }

    // Verifica se livro existe e tem estoque
    const livro = await pool.query(
      "SELECT * FROM livros WHERE id = $1",
      [livro_id]
    );

    if (livro.rows.length === 0) {
      return res.status(400).json({ erro: "Livro não encontrado" });
    }

    if (livro.rows[0].quantidade_disponivel < 1) {
      return res.status(400).json({ erro: "Livro sem estoque disponível" });
    }

    // Verificando limite de 3 emprestimos ativos por usuario
    const emprestimosAtivos = await pool.query(
      "SELECT COUNT(*) FROM emprestimo WHERE usuario_id = $1 AND status = 'ATIVO'",
      [usuario_id]
    );

    if (Number(emprestimosAtivos.rows[0].count) >= 3) {
      return res.status(400).json({
        erro: "Usuário já possui 3 empréstimos ativos",
      });
    }

    // Definindo datas automaticamente
    const data_emprestimo = new Date();
    const data_devolucao = new Date();
    data_devolucao.setDate(data_devolucao.getDate() + 7);

    // Registra empréstimo
    const novoEmprestimo = await pool.query(
      `INSERT INTO emprestimo 
       (usuario_id, livro_id, data_emprestimo, data_devolucao, status)
       VALUES ($1, $2, $3, $4, 'ATIVO')
       RETURNING *`,
      [usuario_id, livro_id, data_emprestimo, data_devolucao]
    );

    // Atualiza estoque do livro (-1)
    await pool.query(
      "UPDATE livros SET quantidade_disponivel = quantidade_disponivel - 1 WHERE id = $1",
      [livro_id]
    );

    res.status(201).json(novoEmprestimo.rows[0]);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao registrar empréstimo" });
  }
});


// Inicia servidor
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
