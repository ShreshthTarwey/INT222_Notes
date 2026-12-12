const http = require('http') //import module

http.createServer((req,res) => {
    function add(a,b){
        return a+b;
    }
    res.end(`The sum is ${add(4,5)}`)
}).listen(3000, ()=>{   //This is how we started the server
    console.log("Server is running")
})