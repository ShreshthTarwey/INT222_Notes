const express = require('express')

const app = express()

//custom Middleware

app.use((req, res, next)=>{
    console.log(`Request Method: ${req.method}, URL: ${req.url}`)
    next() //Move to next handler
})

//route
app.get('/', (req, res)=>{
    res.send("Hello this is middleware")
})

app.listen(3000, ()=>{
    console.log("Running....")
})
