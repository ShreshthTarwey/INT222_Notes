var express = require('express')
var obj = express()
const cookieParser = require('cookie-parser')

obj.use(cookieParser()) //middleware
obj.use(express.urlencoded({extended: true})) //middleware

//connect this js with the form 
obj.get('/', (req, res) => {
    res.sendFile(__dirname + '/cookie.html')
})

//set-cookie
obj.post('/set-cookie', (req, res) => {
    var theme2 = req.body.theme1
    res.cookie('theme', theme2)
    res.send(`theme set for ${theme2}  <a href='/get-cookie'>Get Cookie</a>`)
})

//get-cookie
obj.get('/get-cookie', (req, res) => {
    const theme3 = req.cookies.theme
    res.send(`theme set for ${theme3} node <a href='/delete-cookie'>Delete Cookie</a>`)
})

//delete-cookie
obj.get('/delete-cookie', (req, res) => {
    res.clearCookie('theme')
    res.send("cookie cleared!")
})

//start the server
obj.listen(3000, () => {
    console.log('running....http://localhost:3000/')
})