const http = require('http');
const { json } = require('stream/consumers');

const server = http.createServer((req, res)=>{
    // res.writeHead(200, {"content-type" : "text/plain"});
    // res.end("Hello Server");
    // res.writeHead(200, {"content-type" : "text/html"});
    res.writeHead(200, {"content-type": "application/json"});
    if(req.url=='/'){
        // res.end("<h1>This is home page</h1>");
        res.end(JSON.stringify({name: "sh", class: "CSE"}));
    }
    else if(req.url=='/about'){
        // res.end("<h1>This is about page</h1>");
        res.end(JSON.stringify({name: "sh", class: "CCC"}));
    }
})

server.listen(8000, ()=>{
    console.log("http://localhost:8000");
})