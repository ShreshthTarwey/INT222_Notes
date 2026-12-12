const fs = require('fs');
const { finished } = require('stream');

// //async function

// fs.readFile("data.txt", "utf-8", (err, data)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log(data);
//     }
// });

// //sync function

// const data = fs.readFileSync("data.txt", "utf-8");

// console.log(data);

// console.log("Reading json data");

// fs.readFile("data.json", "utf-8", (err, data)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log(JSON.parse(data));
//     }
// }); 


// //Writing data into file

// console.log("Writing data");

// fs.writeFile("info.txt", "Hello World!!", (err)=>{
//     if(err){
//         console.log("Error came");
//     }
//     else{
//         console.log("Data written");
//     }
// });

// fs.writeFileSync("info2.txt", "Hello world 2", (err)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("Data written");
//     }
// });

// console.log("Writing JSON data");

// fs.writeFile("info3.json", JSON.stringify({name: "Shreshth"}  ), (err)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("JSON data written");
//     }
// });

// console.log("Appending into a file");

// fs.appendFile("info.txt", "\nNew", (err)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("Data written");
//     }
// });


// same with the sync

//Rename a file

// fs.rename("info.txt", "newFile.txt", (err)=>{
//     if(err){
//         console.log(err);
//     }
//     else{
//         console.log("Name changed");
//     }
// });


//Deleting a file

// fs.unlink("newFile.txt", (err)=>{
    // console.log("File deleted");
// });


// fs.readdir() ////->>>>>>>>. Explain this  gemini i forgot thhis

// const readStream = fs.createReadStream("data.txt", "utf-8");

// readStream.on("data", (chunk)=>{
//     console.log("Recieved");
//     console.log(chunk);
// });

// readStream.on("end", ()=>{
//     console.log("finished");
// })

// readStream.on("error", (err)=>{
//     // console.log(err);
// });

// const writeStream = fs.createWriteStream("info4.txt");

// writeStream.write("Hello");

// writeStream.end("This is the end");

// writeStream.on("finish", ()=>{
//     console.log("Written");
// });

// writeStream.on("error", (err)=>{
//     console.log("Error");
// });

// const readStream = fs.createReadStream("info4.txt", "utf-8");
// const writeStream = fs.createWriteStream("info5.txt");

// readStream.pipe(writeStream);


