const express = require('express')

const fs = require('fs')

const app = express()

//To read the data

app.use(express.urlencoded({extended:true}))

//Show form

app.get('/', (req,res)=>{
    res.send(`
        <h2>A form</h2>
        <form action = "/submit" method = "post">
        NAME: <input type = "text" name="name"><br><br>
        EMAIL: <input type = "email" name="email"><br><br>
        <button type = "submit">Submit</button>
        </from>        
        
        `)
})

app.post('/submit', (req, res)=>{
    const data = `NAME : ${req.body.name}, EMAIL: ${req.body.email}`

    fs.appendFile('data.txt', data, (err)=>{
        if(err){
            res.send("Error!!!")
        }
        else{
            res.send("Data is send successfully")
        }
    })
})

app.listen(3000, ()=>{
    console.log("Server running at http://localhost:3000")
})
