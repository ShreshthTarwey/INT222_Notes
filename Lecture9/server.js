// const http = require('http') //importing module

// //creating a server
// const server = http.createServer((req, res) => {
//     res.writeHead(200, {'content-type' : 'text/plain'})
//     res.end("hello there")
// })

// //start server 
// server.listen(3000, () => {
//     console.log("Server is running at http://localhost:3000");
// })


// const http = require('http')

// http.createServer((req, res) => {   //Creating a server
//     res.end("This is a new page");

// }).listen(3000, () => { //Start Seerver
//     console.log("Server running ")
// })

const http = require('http')
const server = http.createServer((req,res) => {
    res.write("This is another way")
    res.end();
})

server.listen(3000, ()=> {
    console.log("Server Running")
})