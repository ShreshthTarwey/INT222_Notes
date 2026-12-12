const express = require('express');

const app = express();

const userRouter = require('./users');

app.use('/users', userRouter);

app.get('/', (req,res)=>{
    res.send("Normal Page");
});

app.get('/user/:id', (req,res)=>{
    res.send(`The id is ${req.params.id}`);
})

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
});