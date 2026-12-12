//import 
const { log } = require('console')
const http = require('http')

//creation of server
const server = http.createServer((req, res) => 
{
    res.writeHead(200, {"content-type" : "text/plain"})
    res.end("HELLO SERVER")
}) 

//start the server 
server.listen(3000, () => {
    console.log("Server running")
})