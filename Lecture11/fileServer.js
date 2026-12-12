const http = require('http')
const fs = require('fs')

//funtion to include message

function showAndSave(res){
    const message = 'hello this should be displayed';

    //write message in file 
    fs.writeFile('output1.txt', message, (err) => {
        if(err){
            res.writeHead(404, {'content-type' : 'text/plain'});
            res.write("Error in writing file")
        }
        else{
            res.writeHead(200, {'content-type' : 'text/plain'})
            res.write(message)
        }
        res.end();
        
    })
}

//create the server 

http.createServer((req,res) => {
    showAndSave(res);
}).listen(3000, () =>{
    console.log("Server starting at http://localhost:3000")
})