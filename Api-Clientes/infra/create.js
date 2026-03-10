const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, './database.db');

const db = new sqlite3.Database(dbPath, (erro) => {
    if (erro) {
        console.error('Erro ao conectar ao banco de dados:', erro);
    } else {
        console.log('Conexão com o banco de dados estabelecida com sucesso!');
    }
});