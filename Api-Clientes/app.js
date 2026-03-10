
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const clienteRoutes = require('./routes/clienteRoutes');

app.use('/clientes', clienteRoutes);

app.listen(port, () => {
console.log(`Servidor rodando em http://localhost:${port}`);
});