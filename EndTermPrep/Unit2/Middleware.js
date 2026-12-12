const express = require('express');

const app = express();

const checkPassword = (req,res,next)=>{
    if(req.query.pass === '1234'){
        next();
    }
    else{
        res.status(404).send("Access Denied");
    }
}

app.use('/secret-data',checkPassword);

app.get('/', (req,res)=>{
    res.send("<a href='/secret-data?pass=1234'>Go</a>");
});

app.get('/secret-data', (req, res)=>{
    console.log("Security Check passed");
     res.send("Welcome to secret data 🔐");
})

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
})