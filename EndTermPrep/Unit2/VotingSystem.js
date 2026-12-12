const express = require('express');

const cookieParser = require('cookie-parser');

const session = require('express-session');

const app = express();

app.use(cookieParser());

app.use(express.urlencoded({extended: true}));

app.use(express.json());

app.use(session({
    secret: 'secret',
    resave: false,
    saveUninitialized: true
}));

app.get('/login/:user', (req,res)=>{
    req.session.username = req.params.user;
    res.cookie('hasLoggedIn', 'true');
    res.send(`<h1>User ${req.session.username} Logged in`);
});

app.get('/vote/:party', (req, res)=>{
    if(req.cookies.hasLoggedIn == 'true'){
        if(req.session.voted){
            res.send(`<h1>You already voted ${req.session.username}`);
        }
        else{
            req.session.voted = true;
            res.send(`<h1>Vote Casted for party ${req.params.party}`);
        }
    }
    else{
        res.send(`<h1>You have not logged in</h1>`)
    }
});

app.get('/logout', (req, res)=>{
    req.session.destroy();
    res.clearCookie('hasLoggedIn');
    res.send("Logged Out");
});

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
});