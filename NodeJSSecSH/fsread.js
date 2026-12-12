// for text file 
// import fs from 'fs'
// const filePath = 'read.txt'
// fs.readFile(filePath, 'utf-8', (err, data) => {
//     if(err){
//         console.log('Error in reading file: ', err);
//         return 
//     }
//     console.log('File content is: \n', data)
// })


//for JSON file
import fs from 'fs'
const filePath = 'read.json'
fs.readFile(filePath, 'utf-8', (err, data) => {
    if(err){
        console.log('Error in reading file: ', err);
        return 
    }
    const data1 = JSON.parse(data)
    console.log('File content is: \n', data1)
})