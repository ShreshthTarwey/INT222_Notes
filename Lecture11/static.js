const http = require('http')

const server = http.createServer((req, res) => {

    if (req.url === '/' || req.url === '/home') {
        res.writeHead(200, { 'content-type': 'text/html' })

        res.write('<h1>This is home</h1>')
    }
    else if (req.url === '/about') {
        res.write('<h1> Service </h1>')
    }
    else if (req.url === '/contact') {
        res.write('<h1> Contact us</h1>')
    }
    else {
        res.writeHead(404, { 'content-type': 'text/html' })
        res.write("<h1> 404 file not found </h1>")
    }
}).listen(3000, () => {
    console.log("Server running at http://localhost:3000")
})