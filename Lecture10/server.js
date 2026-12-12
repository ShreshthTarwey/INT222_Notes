//Reading content and diplaing it on server

const fs = require('fs')

const http = require('http') //Import Modules


http.createServer((req,res) => {
    fs.readFile('output.txt', 'utf-8', (err, data)=>{
        if(err) {
            res.end("err")
        }
        else{
            res.end(data)
        }
    })

}).listen(3000,() => {
    console.log("Server started at http://localhost:3000");
})