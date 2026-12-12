const express = require('express')
const app = express()

//home page
app.get('/', (req, res) => {
    res.send('<h1>Welcome to home page</h1>')
})

//about page
app.get('/about', (req, res) => {
    res.send('<h1>Welcome to about page</h1>')
})

//contact page
app.get('/contact', (req, res) => {
    res.send('<h1>Welcome to contact page</h1>')
})

//start the server
app.listen(3001, () => {
    console.log("router is working")
})
