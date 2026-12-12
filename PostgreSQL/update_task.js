const pool = require('./db')

async function updateUser(name, pkg){
    const query = "UPDATE placements SET package = $1 WHERE student_name = $2 RETURNING *";
    const res = await pool.query(query, [pkg, name]);
    console.log(res.rows[0]);
}

// updateUser('shreshth@test.com', 'Shreshth Tarwey');

module.exports = updateUser;