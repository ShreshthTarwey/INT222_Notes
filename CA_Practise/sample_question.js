const express = require('express')

const app = express();

const fs = require('fs');

app.use(express.urlencoded({extended : true}))

app.get("/",(req,res)=>{
    res.send(`<form action="/delete" method="post">
        <input type="text" name="name" placeholder="Enter a file name">
        <button>Submit</button>
    </form>`)
})

app.post("/delete", (req,res)=>{
    const name = req.body.name;
    fs.unlink(name, (err)=>{
        if(err){
            res.send("Error in deleting file")
        }
        else{
            res.send("File successfully deleted");
        }
    })
})

app.listen(3000, ()=>{
    console.log("Server running at http://localhost:3000");
})