var express = require('express')
var obj = express()
var cookieParser = require('cookie-parser')
obj.use(cookieParser())

//set cookie
obj.get('/set-cookie', (req, res) => {
    res.cookie('theme', 'dark')
    res.send('cookie for theme has been stored')
})

//read the cookie 
obj.get('/get-cookie', (req, res) => {
    var cookiename = req.cookies.theme
    res.send(`the cookie is ${cookiename}`)
})

//clear the cookie
obj.get('/delete-cookie', (req, res) => {
    res.clearCookie('theme')
    res.send('cookie is cleared')
})

//start the server
obj.listen(3000, () => {
    console.log('server is running in http://localhost:3000')
})