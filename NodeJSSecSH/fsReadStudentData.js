import fs from 'fs'
const filePath = 'studentData.json'
fs.readFile(filePath, 'UTF-8', (err, data) => {
    if(err){
        console.log("Error in reading file ", err)
        return
    }
    const data1 = JSON.parse(data)
    console.log("File data is: \n", data1)
})
