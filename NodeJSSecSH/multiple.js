const http = require('http')
const server = http.createServer((req, res) => {
    if(req.url === "/"){
        res.writeHead(200, {"content-type" : "text/html"})
        res.end('<h1>This is home page!</h1>')
    }
    else if(req.url === "/about"){
        res.writeHead(200, {"content-type" : "text/html"})
        res.end('<h1>This is about page!</h1>')
    }
    else if(req.url === "/contacts"){
        res.writeHead(200, {"content-type" : "text/html"})
        res.end('<h1>This is contact page!</h1>')
    }
    else{
        res.writeHead(404, {"content-type" : "text/html"})
        res.end('<h1>Error 404 page not found</h1>')
    }
})

server.listen(4004, () => {
    console.log("Server starting in http://localhost:4004/")
})