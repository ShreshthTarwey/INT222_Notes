const express = require('express');


const app = express();


app.get('/', (req,res)=>{
    res.send(`<h1>Hello to home page</h1>
        <a href="/about">Go to about</a>
        
        `);
})

app.get('/about', (req,res)=>{
    res.send(`<h2>This is about page</h2>`);
})

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
})