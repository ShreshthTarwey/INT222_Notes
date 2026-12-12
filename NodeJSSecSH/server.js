//reading content and display it on server 
const fs = require('fs')
const http = require('http')  //import module

//creation of the server 
http.createServer((req, res) => {
    fs.readFile('output.txt', 'utf-8', (err, data) => {
        if(err){
            res.end("err")
        }
        else{
            res.end(data)
        }
    })
}).listen(3000, () => {
    console.log("Open browser http://localhost:3000/")
})