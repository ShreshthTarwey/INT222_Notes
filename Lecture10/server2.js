//import
const http = require('http')

//creation of a server
const server = http.createServer((req,res) => {
    res.writeHead(200, {'content-type': 'text/plain'});
    // res.write()
    res.end("Hello Server")
}).listen(3000, ()=>{
    console.log("Server running at http://localhost:3000");
})