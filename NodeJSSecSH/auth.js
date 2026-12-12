const express = require('express')
const app = express()

//custom middleware
function checkUser(req, res, next) {
    if(req.query.user === 'admin') {
        console.log('Access granted')
        next()
    }
    else{
        console.log('Access Denied')
        res.status(403).send("Access is denied")
    }
}

//apply the middleware for a specific route
app.get('/dashboard', (req, res) => {
    res.send('Welcome to the dashboard')
})

//start the server 
app.listen(3000, () => {
    console.log("running in port http://localhost:3000/");
})