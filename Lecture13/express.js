const express = require('express')

const app = express() //Object Creation


app.use(express.urlencoded({extended:true}))


app.get('/', (req,res) => {



    res.send(`
        <form action = "/submit" method="post">
        <input type = "text" name ="name" placeholder = "Enter your name">
        <button type = "submit">SEND</button>
        </form>
        `)

})


app.post('/submit', (req,res)=>{
    res.send(`HELLO ${req.body.name}`)
})

app.listen(3000, ()=>{
    console.log("Server running at http://localhost:3000")
})