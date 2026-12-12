const http = require('http')

const server  = http.createServer((req, res)=>{
    res.writeHead(200, {"Content-Type" : "text/plain"});
    if(req.url == "/"){
        res.end("This is home page");
    }
    else if(req.url == "/about"){
        res.end("This is about page");
    }
    else{
        res.statusCode = 404;
        res.end("Error");
    }
})

server.listen(3000, ()=>{
    console.log("http://localhost:3000");
})