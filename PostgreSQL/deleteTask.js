const pool = require('./db')

async function deleteUser(email){
    const query = "DELETE FROM users WHERE email = $1 RETURNING *";
    const res = await pool.query(query, [email]);
    console.log("Removed: ",res.rows[0]);
}

// deleteUser("shreshth@test.com");

module.exports = deleteUser;