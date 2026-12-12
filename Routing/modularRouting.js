const express = require('express');

const app = express();

app.get('/', (req,res)=>{
    res.send(`<h1>Hello this is home page</h1>
        <a href="/auth2/auth">Auth</a>
        `)
});

const auth = require('./auth');

app.use('/auth2', auth);

// app.use('/auth2/login', auth);

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
})

