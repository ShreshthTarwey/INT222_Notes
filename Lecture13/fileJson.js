const express = require('express')

const app = express()

app.get('/', (req,res)=>{

    const user = {
        name: "ABC",
        age: 23,
        Dept: "CSE"
    }

    res.json(user)




})

app.listen(3000, ()=>{
    console.log("Server is at http://localhost:3000")
})