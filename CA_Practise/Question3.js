const http = require('http');

const fs =require('fs')

const server = http.createServer((req, res)=>{
        res.writeHead(200, {"Content-Type" : "application/json"});
        fs.readFile("./index.json", "utf-8", (err, data)=>{
            if(err){
                console.log(err);
                res.end("Error")
                // return;
            }
            else{
                res.end(data);
            }
        })

})

server.listen(3000, ()=>{
    console.log("http://localhost:3000");
})