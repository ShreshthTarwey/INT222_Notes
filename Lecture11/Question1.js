const http = require('http');
const fs = require('fs');

http.createServer((req,res) =>{
    fs.readFile('output.txt','utf-8',(err,data)=>{
        if(err){
            res.end("Error");
        }
        else{
            res.end(data);
        }
    })  
}).listen(3000, ()=>{
    console.log("Server is running on http://localhost:3000");
})