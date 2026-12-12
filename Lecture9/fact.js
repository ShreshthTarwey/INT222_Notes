const http = require('http');

const server = http.createServer((req, res) => {
    function check(a,b){
        return a>b;
    }
    function fact(n){
        let ans = 1;
        for(let i=n;i>=1;i--){
            ans = ans * i;
        }
        return ans;
    }
    res.end(`The fact of num 5 is ${fact(5)}`);

});

server.listen(3000, ()=>{
    console.log("Server is running");
})