const http = require('http')

function getData(res){
    res.write('<h1> Welcome to the home page! </h2>')
}

http.createServer((req,res) => {
    res.writeHead(200, {'context-type' : 'text/html'})
    getData(res);
    res.end()
}).listen(3000, () => {
    console.log("Server running at http://localhost:3000");
})