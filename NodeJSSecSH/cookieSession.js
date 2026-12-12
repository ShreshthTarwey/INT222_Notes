var session = require('cookie-session')
var express = require('express')
var obj = new express()

//set up the session
obj.use(session({
    name: "session",
    keys: ['secret-key'],
    maxAge: 5*60*1000
}))

//set the session
obj.get('/set-session', (req, res) => {
    req.session.user = "ABC"
    req.session.city = "XYZ"
    res.send(`session set! <a href="/get-session">Get Session</a>`)
})

//read the data
obj.get('/get-session', (req, res) => {
    var user = req.session.user
    var city = req.session.city
    res.send(`stored session for ${user} and ${city} <a href="/delete-session">Delete session</a>`)
})

//delete the session
obj.get('/delete-session', (req, res) => {
    res.session = null
    res.send(`session deleted <a href="/set-session">Set session</a>`)
})

//start the server
obj.listen(3000, () => {
    console.log("running")
})