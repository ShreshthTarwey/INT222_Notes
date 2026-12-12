const express = require('express') //import the module
const app = express() //obj creation
app.use(express.urlencoded({extended: true}))

app.get('/', (req, res) => {
    res.send(`
        <form action="/submit" method="post">
            <h1>Student Form</h1>
            <input type="text" name="name" placeholder="Enter your name"><br>
            <input type="email" name="email" placeholder="Enter your email"><br>
            <input type="text" name="dept" placeholder="Enter your Department"><br>
            <input type="text" name="sec" placeholder="Enter your Section"><br>
            <input type="number" name="roll" placeholder="Enter your Roll number"><br>
            <input type="text" name="add" placeholder="Enter your Address"><br>
            <button type="submit">SEND</button>
        </form>
    `)
})

app.post('/submit', (req, res) => {
    res.send(`HELLO 
        <p>Name: ${req.body.name}</p> 
        <p>Email: ${req.body.email}</p> 
        <p>Department: ${req.body.dept}</p> 
        <p>Section: ${req.body.sec}</p> 
        <p>Roll No: ${req.body.roll}</p> 
        <p>Address: ${req.body.add}</p>`)
})


app.get('/about', (req, res) => {
    res.send(`
        <p>I’m Sreyansh Tarway, a 21-year-old CSE student at LPU. I’m into web dev, Java, PHP, DSA, and AI.</p>
    `)
})

app.listen(3000, () => {
    console.log("Server running in port http://localhost:3000/ http://localhost:3000/about")
})