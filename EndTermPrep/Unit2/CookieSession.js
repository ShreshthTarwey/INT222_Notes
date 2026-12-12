const cookieSession = require('cookie-session');

const express = require('express');

const app = express();

app.use(cookieSession({
    name: 'session',
    keys: ['key1', 'key2'],
    maxAge: 24*60*60*1000
}));

app.get('/', (req, res)=>{
    if(req.session.views){
        req.session.views++;
        res.send(`You have visited ${req.session.views} times.`);
    }
    else{
        req.session.views = 1;
        res.send("<h1>Welcome</h1>");
    }
});

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
})