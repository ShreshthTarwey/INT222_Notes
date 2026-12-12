const express = require('express')
const fs = require('fs')
const app = express()

app.use(express.urlencoded({extended: true}))

app.get('/', (req, res) => {
    res.send(`
        <form action="/submit" method="post">
            <h1>Student Form</h1>
            <input type="text" name="name" placeholder="Enter your name"><br>
            <input type="email" name="email" placeholder="Enter your email"><br>
            <button type="submit">SEND</button>
        </form>
    `)
})

app.post('/submit', (req, res) => {
    const data = `
    NAME: ${req.body.name},
    EMAIL: ${req.body.email}`

    fs.appendFile('data.txt', data, (err) => {
        if(err) {
            res.send("Error in saving file")
        }
        else{
            res.send('<h3>Data is saved successfully</h3>')
        }
    })
})

app.listen(3000, () => {
    console.log("Server running in port http://localhost:3000/")
})