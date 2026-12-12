const http = require('http')
const url = require('url')
http.createServer((req,res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    const obj = url.parse(req.url,true).query;
    const num = parseInt(obj.num);
    res.write("Multiplication of number is:----\n")
    for(let i=1;i<=10;i++){
        res.write(`${num} x ${i} = ${num*i}\n`);
    }
    res.end("Table Done!!!")
    
}).listen(3000, ()=>{
    console.log("Server is running");
})