var session = require('cookie-session')

var express = require('express')

var obj = express()


obj.get('/', (req, res) => {
    res.send(`<h1>Home Page</h1>
        <a href="/set-session">Set Session</a>
    `)
})


obj.use(session({
    name:"session",
    keys:['secret-key'],
    maxAge:5*60*1000
}))

//set the session

obj.get('/get-session', (req, res) => {
    if(req.session.user){
        res.send(`User: ${req.session.user} and City: ${req.session.city}<br>
            <a href="/delete-session" >Delete Session</a>`)
    } else {
        res.send("No session found!")
    }
})


obj.get('/set-session', (req, res)=> {
    req.session.user = "abc"
    req.session.city = "xyz"
    res.send(`session set! <a href = "/get-session"> get session </a>`)
})


//delete the session

obj.get('/delete-session', (req,res)=>{
    req.session = null;
    res.send(`Session deleted! <a href = "/set-session"> set session</a>`)
})

obj.listen(3000, ()=>{
    console.log("Server running at http://localhost:3000")
})
