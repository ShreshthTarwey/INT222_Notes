const http = require('http')
function getData(res) {
    res.write(' <h1>Welcome to the home page! </h1>')
}

http.createServer((req, res) => {
    res.writeHead(200, {'content-type' : 'text/html'})
    getData(res)
    res.end()
}).listen(3001, () => {
    console.log("Server running in http://localhost:3001/")
})