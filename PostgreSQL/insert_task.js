// const { model } = require('mongoose');
const pool = require('./db');



async function init() {
    try {
        const query = `CREATE TABLE IF NOT EXISTS placements (
                        id SERIAL PRIMARY KEY,
                        student_name VARCHAR(100) NOT NULL,
                        company VARCHAR(100) NOT NULL,
                        package NUMERIC(10, 2)   
                    )`
        await pool.query(query);
        console.log("Connected with database and table created");
    }
    catch (err) {
        console.log("Error!!!", err);
    }


}

async function insertUser(name, company, package) {
    try {
        await init();
        const query = "INSERT into placements (student_name, company, package) VALUES ($1, $2, $3) RETURNING *";
        const res = await pool.query(query, [name, company, package]);

        console.log("User created", res.rows[0]);
        return res.rows[0].id;
    }
    catch (err) {
        console.log("Error in inserting", err);
    }

}

async function main() {
    await init();
    const id = await insertUser("Shreshth", "shreshth@test.com");
}

// main();

module.exports = insertUser;

