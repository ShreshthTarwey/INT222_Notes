const express = require('express')

const fs = require('fs')

const app = express();

//Custom middleware

function requestLogger(req, res, next){
    let message = `${Date.now()} + ${req.url} + \n`;
    fs.appendFile("./log.txt" , message, (err)=>{
        if(err){
            res.send("Error")
        }
        
    })
    next();
}

app.use("/", requestLogger);

app.get("/" , (req,res)=>{
    res.send("Hello");
})

app.get("/a", (req,res)=>{
    res.send("Hii");
})

app.listen(3000, ()=>{
    console.log("http://localhost:3000")
})
