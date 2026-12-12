const  http = require('http')


const server = http.createServer((req,res)=>{
    res.writeHead(200, {'content-type' : 'application/json'});
    const data = {
        name : "ABC",
        course : "CSE"
    }
    res.end(JSON.stringify(data))
})

server.listen(3000, ()=>{
    console.log("Server Running at http://localhost:3000")
})
