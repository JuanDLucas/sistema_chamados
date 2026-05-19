const mysql = require('mysql2/promise');
// const { connect } = require('..');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number (process.env.DB_PORT || 3000),
    waitFotConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

module.exports = pool;