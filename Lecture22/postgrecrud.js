import pool from "./db.js";

async function init(){
    await pool.query(`
        CREATE TABLE IF NOT EXIST user(
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) UNIQUE NOT NULL 
        )
        `);
        console.log("User table ready");
}

async function createUser(name, email){
    const result = await pool.query(
        "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
        [name, email]
    );
    console.log("CREATED: ", result.rows[0]);
    return result.rows[0].id;
}

async function getUser(){
    const result = await pool.query("SELECT * FROM users");
    console.log("All Users:", result.rows);
}

async function updateUser(id, name){
    const result = await pool.query(
        "UPDATE users SET name = $1 where id = $2 RETURNING *",
        [name, id]
    );
    console.log("Updated:", result.rows[0]);
}


async function deleteUser(id){
    const result = await pool.query(

    );
    console.log("DELETED:", result.rows[0]);
}

