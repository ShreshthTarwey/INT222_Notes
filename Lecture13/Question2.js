const express = require('express')

const app = express() //Object Creation


app.use(express.urlencoded({extended:true}))


app.get('/', (req,res) => {



    res.send(`
        <h1>Welcome</h1>
    <form action="/submit" method="post">
      <input type="text" name="name" placeholder="Enter your name">
      <button type="submit">SEND</button>
    </form>
    <br>
    <h3>Navigate to:</h3>
    <a href="/page2">Go to Page 2</a> |
    <a href="/page3">Go to Page 3</a>
        `)

})

app.get('/page2', (req,res) =>{
    res.send(`<form action = "/page2s" method="post">
        
        <button type = "submit">Submit</button>
        </form>
        
        `

     )
})

app.post('/page2s', (req,res)=>{
    res.send(`HELLO this is page2`)
})

app.post('/submit', (req,res)=>{
    res.send(`HELLO ${req.body.name}`)
})

app.get('/page3', (req,res) =>{
    res.send(`<form action = "/page3s" method="post">
        
        <button type = "submit">Submit</button>
        </form>
        
        `

     )
})

app.post('/page3s', (req,res)=>{
    res.send(`HELLO this is page3`)
})

app.post('/submit', (req,res)=>{
    res.send(`HELLO ${req.body.name}`)
})

app.listen(3000, ()=>{
    console.log("Server running at http://localhost:3000")
})