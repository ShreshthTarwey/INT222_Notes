//Server html file based on route 

const http = require('http')
const fs = require('fs')

const sever = http.createServer((req,res) => {
    if(req.url === '/' || req.url === '/home'){
        fs.readFile('home.html', (err, data) => {
            if(err){
                res.writeHead(400)
                res.write("Bad Request")
            }
            else{
                res.writeHead(200, {"content-type" : 'text/html'});
                res.write(data);
            }
        })
    }
    else if(req.url === '/about'){
        fs.readFile('about.html',(err,data)=>{
            if(err){
                res.writeHead(400)
                res.write("Error")
            }
            else{
                res.writeHead(200,{'content-type' : 'text/html'})
                res.write(data);
                res.end();
            }
        });
    }
    else if(req.url === '/contact'){
         fs.readFile('contact.html',(err,data)=>{
            if(err){
                res.writeHead(400)
                res.write("Error")
            }
            else{
                res.writeHead(200,{'content-type' : 'text/html'})
                res.write(data);
                res.end();
            }
        });
    }
    else{
        res.writeHead(404, { "Content-Type": "text/html" });
    res.end(
      "<h1>404 Not Found</h1><p>The page you are looking for does not exist.</p>")
    }
}).listen(3000, () =>{
    console.log("Server running at http://localhost:3000")
})