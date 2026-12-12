const express = require('express')

const app = express() ///Object creation

const port = 3000

app.get('/', (req,res) => {
    res.send(`
        <form action = "/goo" method="get">
        <input type="name" name="name" placeholder = "Enter name">
        <input type="number" name="num" placeholder = "Enter marks">
        <input type="number" name="num2" placeholder= "Enter Total marks">
        <button type = "Submit">Submit</button>
        </form>
        `)
})

app.get('/goo', (req,res) => {
    const name = req.query.name;
    const marks = req.query.num;
    const totalMarks = req.query.num2
    const percentage = (marks/totalMarks)*100;
    
    res.send(
            `<p>THe percentage is ${percentage}%`
        )
})


app.listen(port, ()=>{
    console.log("Server running at http://localhost:3000")
})




