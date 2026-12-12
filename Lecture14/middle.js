const express = require('express')

const app = express()

//custom Middleware

var log = (req, res, next) =>{
    console.log("First middleware running")
    next()
}

var log2 = (req, res, next) =>{
    console.log("Second middleware running")
    next()
}

var log3 = (req, res, next) =>{
    console.log("Third middleware running")
    next()
}

app.use(log)
app.use(log2)
app.use(log3)


app.get('/', (req, res) =>{
    res.send("Middleware second example");
})


app.listen(3000, ()=>{
    console.log("Server is runinng...");
})