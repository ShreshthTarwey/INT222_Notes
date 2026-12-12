const express = require('express');

const cookieParser = require('cookie-parser');

const app = express();

app.use(cookieParser());

app.get('/set-theme/:color', (req, res)=>{
    const theme = req.params.color;
    res.cookie("theme", theme);
    res.send("<h1>Cookie Set</h1><a href='/get-theme'>Go</a>");
});

app.get('/get-theme', (req, res)=>{
    const theme = req.cookies.theme;
    if(theme){
        res.send(`The theme is ${theme}`);
    }
    else{
        res.send("No Cookie");
    }
});

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
});

