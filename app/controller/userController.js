const bcrypt = require('bcrypt');
const pool = require('../database/db');

async function createUser(req, res){
    try{
        // requisição do tipo post usamos pelo body
        const { nome, email, senha, role } = req.body;

        // !var - testa todas as condições negativas
        // false, 0, null, undefined
        if (!nome || !email || !senha){
            return res.status(400).json({
                error: 'nome, emai e senha são obrigatorios'
            });
        }

        const emaiNorm = String(email).trim().toLowerCase();
        const nomeNorm = String(nome).trim();

        if(!emaiNorm.includes('@') || emaiNorm.length < 5) {
            return res.status(400).json({error: 'email inválido'});
        }

        if (String(senha).length < 6) {
            return res.status(400).json({error: 'A senha deve conter pelo menos 6 caracteres'});
        }

        const allowedRoles = ['CLIENTES', 'ATENDENTE', 'ADMINISTRADOR']
        const roleFinal = allowedRoles.includes(role) ? role: 
            'CLIENTE';

        const [exists] = await pool.query(
            'SELECT id FROM usuarios WHERE email = ? LIMIT 1',
            [emaiNorm]
        );

        if (exists.length > 0) {
            return res.status(409).json(
                {error: 'email já cadastrado'}
            );
        }

        const senhaHash = await bcrypt.hash(String(senha), 10);

        const [result] = await pool.query(
            'INSERT INTO usuarios (nome, email, senha_hash, role) VALUES (?,?,?,?)',
            [nomeNorm, emaiNorm, senhaHash, roleFinal]
        );

        return res.status(201).json({
            id: result.insertId,
            nome: nomeNorm,
            email: emaiNorm,
            role: roleFinal
        });       
    }catch (err){
        return res.status(500).json({ 
                error: 'erro interno', 
                detail: err.message
            });
    }
}

module.exports = {
    createUser
}