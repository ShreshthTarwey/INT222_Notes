const express = require('express')
const session = require('express-session');

const app = express();

app.use(session({
    secret: 'my secret key',
    resave: false,
    saveUninitialized: true
}));

app.get('/', (req, res)=>{
    if(req.session.views){
        req.session.views++;
        res.send(`You have visited ${req.session.views} times.`);
    }
    else{
        req.session.views = 1;
        res.send(`Welcome`);
    }
});

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
})