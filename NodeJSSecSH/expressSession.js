const express = require('express')
const session = require('express-session')
const app = express()

app.use(express.urlencoded({
    extended : true
}))

//setup a session
app.use(session({
    secret : 'mySecretKey',
    resave : false,
    saveUninitialized : true
}))

//home page
app.get('/', (req, res) => {
    res.send (`
        <form action="/login" method="post">
        <input typr="text" name="username" placeholder='Enter your name'></input>
        <button>Login</button>
    </form>
    <br>
    <a href="/profile">GO TO PROFILE</a>
    `)
})

//login page
app.post('/login', (req, res) => {
    const name = req.body.username
    //save name in session
    req.session.user = name
    res.send(`session created for ${name} <br> <a href="/profile">GO TO PROFILE</a>`)
})

//profile page
app.get('/profile', (req, res) => {
    if(req.session.user){
        res.send(`Welcome ${req.session.user} <br> <a href="/logout">Logout</a>`)
    }
    else{
        res.send(`No session found <a href="/logout">Logout</a>`)
    }
})

//logout page
app.get('/logout', (req, res) => {
    req.session.destroy
    res.send(`Logout! <a href='/'>GO HOME</a>`)
})

//start the server
app.listen(3000, () => {
    console.log("running")
})