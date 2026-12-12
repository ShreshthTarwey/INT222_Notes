const http = require('http');

http.createServer((req, res) => {
    function check(a,b){
        return a>b;
    }
    res.end(`The ans is ${check(5,6)}`);

}).listen(3000, ()=> {
    console.log("Server is running");
})