const {Pool} = require('pg');
require('../../loadEnv')(__dirname);

const pool = new Pool({
    user: process.env.PG_USER || 'postgres',
    host: process.env.PG_HOST || 'localhost',
    port: Number(process.env.PG_PORT || 5432),
    password: process.env.PG_PASSWORD_COMPANY,
    database: process.env.PG_DATABASE_COMPANY || 'company_db'
});

async function init() {
    const query =  `CREATE TABLE IF NOT EXISTS temp(
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE
    ) `;
     await pool.query(query);
     console.log("Table creation Success");
}

const express = require('express');

const app = express();

app.use(express.json());

app.use(express.urlencoded({extended:true}));

app.get('/', async(req, res)=>{
    res.sendFile(__dirname + '/index.html');
});

app.post('/create', async(req,res)=>{
    await init();
    const query = "INSERT INTO temp(name, email) VALUES($1, $2) RETURNING* ";
    const name = req.body.name;
    const email = req.body.email;
    const result = await pool.query(query, [name, email]);
    console.log(result.rows[0]);
    res.send("<a href='/'>Go Back</a>");
});

app.get('/read', async(req, res)=>{
    const query = "SELECT * FROM temp";
    const result = await pool.query(query);
    let html = "<h1>Data</h1>";
    result.rows.forEach((obj)=>{
        html
    })
})

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
});


