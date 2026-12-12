const pool = require('./db')

async function getAllUsers(){
    try{
    const query = `
        SELECT * FROM placements
    `;
    const res = await pool.query(query);
    // console.log(res.rows);
    // res.rows.forEach((obj)=>{
    //     console.log(`This is id = ${obj.id}`)
    // })
    return res.rows;

}catch(err){
    console.log("Error in reading: ", err);
}
    
}

module.exports = getAllUsers;