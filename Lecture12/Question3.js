const express = require('express')

const app = express()

//home page

app.get('/', (req,res) =>{
    res.send('<h1> Welcome to home page</h1>')
})

app.get('/about', (req,res) =>{
    res.send('<h1>THis is about page</h1>')
})

app.get('/contact', (req,res) =>{
    res.send('<h1>THis is contact page</h1>')
})

app.listen(3000, ()=>{
    console.log("Server is running at http://localhost:3000")
})

