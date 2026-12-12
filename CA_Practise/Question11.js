const express = require('express')
const app = express();

const zlib = require('zlib')

const fs = require('fs')

const readStream = fs.createReadStream("log.txt");
const writeStream = fs.createWriteStream("log.txt.gz")


const gzip = zlib.createGzip();


readStream.pipe(gzip).pipe(writeStream);


writeStream.on("finish", ()=>{
    console.log("Created");
})

readStream.on("error", ()=>{
    console.log("Error");
})