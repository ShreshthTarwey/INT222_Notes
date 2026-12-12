const express = require('express')

const app = express() ///Object creation

const port = 3000
//define the route for the request to root URL


app.get('/', (req,res) => {
    res.send(`
        <form action = "/add" method="get">
        <input type="number" name="num1" placeholder = "First Number">
        <input type="number" name="num2" placeholder = "Second Number">
        <button type = "Submit">Submit</button>
        </form>
        `)
})

app.get('/add', (req,res) => {
    const n1 = Number(req.query.num1)
    const n2 = Number(req.query.num2)
    const sum = n1 + n2;
    res.send(`<h2> Result : ${n1} + ${n2} = ${sum} </h2>`)
})

app.listen(port, ()=>{
    console.log("Server is running at http://localhost:3000")
})

//Start the server

// app.listen(port,()=>{
//     console.log("THe Server is running at http://localhost:3000");
// })