const express = require('express')
const app = express() 
const cookieParser = require('cookie-parser')

app.use(cookieParser())

//set a cookie 
app.get('/setcookie', (req, res) =>
{
    res.cookie('user','ABC', {maxAge :60000}) //this will last for 1 min
    res.send("cookie has been set")
})

//read the cookie 
app.get('/getcookie', (req, res) =>
{
    res.send(`User cookie : ${req.cookies.user}`)
})
//clear the cookie
app.get('/clearcookie', (req, res) =>
{
    res.clearCookie('user')
    res.send('cookie is cleared!')
})

//start the server 
app.listen(3000, () =>
{
    console.log("running in http://localhost:3000")
})