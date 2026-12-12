const express = require('express')
const app = express();

const zlib = require('zlib')

const fs = require('fs')

const readStream = fs.createReadStream("log.txt.gz");
const writeStream = fs.createWriteStream("log.txt")


const gzip = zlib.createGunzip();


readStream.pipe(gzip).pipe(writeStream);


writeStream.on("finish", ()=>{
    console.log("Created");
})

readStream.on("error", ()=>{
    console.log("Error");
})