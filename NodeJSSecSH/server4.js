const http = require('http')
const server = http.createServer((req, res) => {
    res.writeHead(200, {'content-type' : 'application/json'})
    const data = {
        name : "Shreyansh",
        course : "cse"
    }
    res.end(JSON.stringify(data))
})

server.listen(4000, () => {
    console.log("Server start in http://localhost:4000/")
})