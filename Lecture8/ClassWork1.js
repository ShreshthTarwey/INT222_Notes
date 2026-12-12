//Reading and writing in andb hjb 

const fs = require('fs')

const custom = (err, data) =>{
    if(err){
        console.log("Error", err);
        return;
    }
    console.log(data)
}

fs.readFile("read.txt",'utf-8',custom)

const writeData = {
    a : 1,
    b : 2,
    c : 3
}

const writeFilepath = "write.json"

fs.writeFile(writeFilepath,JSON.stringify(writeData), (err)=>{
    if(err) console.log(err);
})