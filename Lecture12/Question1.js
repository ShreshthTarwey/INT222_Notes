const express = require('express')

const app = express() ///Object creation

const port = 3000

app.get('/', (req,res) => {
    res.send(`
        <form action = "/goo" method="get">
        <input type="name" name="name" placeholder = "Enter name">
        <button type = "Submit">Submit</button>
        </form>
        `)
})

app.get('/goo', (req,res) => {
    const name = req.query.name;
    res.send(
            `Welcome!! ${name}`    
        )
})


app.listen(port, ()=>{
    console.log("Server running at http://localhost:3000")
})




