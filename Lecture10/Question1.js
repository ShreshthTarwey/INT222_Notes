//import
const http = require('http')

//creation of a server
function getData(){
    return "\nThis is the String"
}
const server = http.createServer((req,res) => {
    res.writeHead(200, {'content-type': 'text/plain'});
    // res.write()
    res.write(getData());
    res.end("\nHello Server")
}).listen(3000, ()=>{
    console.log("Server running at http://localhost:3000");
})