import pkg from "pg"; /* importando  a biblioteca pg que é usado para conversar
 com o postgresql, ela sabe conectar com o banco, mandar comandos sql e receber dados*/

const { Pool } = pkg; /* aqui estou pegando apenas o pool de dentro do pacote pg, pool é uma
classe que gerencia varias conexões com o banco de dados */

//criando um gerenciador de conexões com o banco de dados.
const pool = new Pool({
    host: "localhost",
    user: "postgres",
    password: "1578",
    database: "postgres",
    port: "5432",
});

export default pool;