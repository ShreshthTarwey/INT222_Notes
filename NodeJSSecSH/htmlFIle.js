//server html file based on route

const http = require('http')
const fs = require('fs')

const server = http.createServer((req, res) => {
    if(req.url === '/' || req.url === '/home'){
        fs.readFile('home.html', (err, data) => {
            if(err){
                res.writeHead(400)
                res.end("error")
            }
            else{
                res.writeHead(200, {'content-type' : 'text/html'})
                res.end("data")
            }
        })
    }

    else if(req.url === '/about'){
        fs.readFile('about.hmtl', (err, data) => {
            res.writeHead(200, {'content-type' : 'text/html'})
            res.end("data")
        })
    }
})

server.listen(4000, () => {
    console.log("server running in http://localhost:4000/")
})