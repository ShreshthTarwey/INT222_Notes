const {Pool} = require('pg');
require('../loadEnv')(__dirname);

const pool = new Pool({
    user: process.env.PG_USER || 'postgres',
    host: process.env.PG_HOST || 'localhost',
    password: process.env.PG_PASSWORD_COMPANY,
    database: process.env.PG_DATABASE_COMPANY || 'company_db',
    port: Number(process.env.PG_PORT || 5432)
});

console.log("Connected to Database");

// init();

module.exports = pool;