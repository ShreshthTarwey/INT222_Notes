const express = require('express')
const app = express()

//custom middleware
app.use((req, res, next) => {
    console.log(`Request Method: ${req.method}, URL: ${req.url},`)
    next()  //move to the next handler 
})

//route
app.get('/', (req, res) => {
    res.send("hello this is middleware")
})

//start the server
app.listen(3000, () => {
    console.log("running in port http://localhost:3000/");
})