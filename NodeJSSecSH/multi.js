//multiple custom middleware
const express = require('express')
const app = express()

//middleware 1
app.use((req, res, next) => {
    console.log("Middleware 1 is running");
    next()
})

//middleware 2
app.use((req, res, next) => {
    console.log("Middleware 2 is running");
    next()
})

//middleware 3
app.use((req, res, next) => {
    console.log("Middleware 3 is running");
    next()
})

//route
app.get('/', (req, res) => {
    res.send("Hello this is middleware")
})

//start the server
app.listen(3001, () => {
    console.log("Server is running in port https://localhost:3001/")
})