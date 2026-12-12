const http = require('http')
const fs = require('fs')
function getData(res){
    try {
        const data = fs.readFileSync('output.txt', 'utf-8');
        res.write(data);
    } catch (err) {
        res.write("err");
    }
}
const server = http.createServer((req,res) =>{
    if(req.url=== '/'){
        res.writeHead(200, {'Content-Type' : 'text/html'});
        getData(res);
        res.end('<h1>This is home page</h1>')
    }
    else if(req.url === '/about'){
        res.writeHead(200, {'Content-Type' : 'text/html'});
        getData(res);
        res.end('<h1>This is about page</h1>')
    }
    else if(req.url === '/contactus'){
        res.writeHead(200, {'Content-Type' : 'text/html'});
        getData(res);
        res.end('<h1>This is Contact Us page</h1>')
    }
    else{
        res.writeHead(404, {'Content-Type' : 'text/html'});
        getData(res);
        res.end('<h1> THis is and error</h1>')
    }
})

server.listen(3000, () => {
    console.log("Server started at http://localhost:3000")
})