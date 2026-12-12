const http = require('http');  //importing module
const url = require('url');

http.createServer((req,res) => {  //Creating 
    const q = url.parse(req.url, true).query
    const a = Number(q.a);
    const b = Number(q.b);
    const sum = a+b;

    res.end("Sum is "+sum);

}).listen(3000, ()=>{
    console.log("Server is running at http://localhost:3000")
})