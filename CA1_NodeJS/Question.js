const fs = require("fs");

function readContent() {
    return new Promise((resolve, reject) => {
        let content = "";   

        fs.readFile("file1.txt", "utf-8", (err, data) => {
            if (err){
                 return reject("Error in file1");
            }
            else{
            content += data;
            }
            
        });

        fs.readFile("file2.txt", "utf-8", (err, data) => {
            if (err){
                return reject("Error in file2");
            } 
            else{
                content+=`\n`; 
                content += data;
            }
            
            resolve(content);
        });
    });
}

async function fun2() {
    let ans = await readContent();
    console.log(ans);
}

fun2();
