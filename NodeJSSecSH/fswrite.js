import fs from 'fs'
const filePath = 'output.json'
const content = {
    name : "nodeJs",
    age : "int222"
}
const content1 = JSON.stringify(content, null, 2);
fs.writeFile(filePath, content1, 'utf-8', (err) => {
    if(err){
        console.error("Error in writing the file", err)
        return 
    }
    console.log("file content is written")
})