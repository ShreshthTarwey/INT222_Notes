const http = require('http')
const server = http.createServer((req, res) => {
    res.writeHead(200, {'content-type' : 'text/html'})

    if(req.url === '/' || req.url === '/home'){
        res.write('<h1>This is home page</h1>')
    }
    else if(req.url === '/about'){
        res.write('<h1>This is about page</h1>')
    }
    else if(req.url === '/service'){
        res.write('<h1>This is services page</h1>')
    }
    else if(url === '/contacts'){
        res.write('<h1>This is contacts page</h1>')
    }
    else{
        res.writeHead(404, {'content-type' : 'text/html'})
        res.write('<h1>404 file not found</h1>')
    }
})