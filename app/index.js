require('dotenv').config();

const express = require('express');
// const pool = require('./database/db');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    // res.send("Olá, mundo!!!");
    res.json({ 
        status: ok,
        message: "Sistema Chamados" });
});

const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, ()=> {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

module.exports = app;