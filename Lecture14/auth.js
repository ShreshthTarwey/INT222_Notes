const express = require('express')

const app = express()


//Custom middleware

function checkUser(req, res, next){
    if(req.query.user === 'admin'){
        console.log("Access Granted");
        next();
    }
    else{
        console.log("Access Denied")
        res.status(403).send("Access is denied!")
    }

}

    //Apply the middleware for a specific route
app.get('/dashboard', checkUser, (req, res)=>{
    res.send("Welcome to the dashboard")
})

//Start the server 

app.listen(3000, ()=>{
    console.log("Server is running at http://localhost:3000")
})