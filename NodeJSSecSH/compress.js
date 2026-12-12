const { log } = require('console')
const fs = require('fs')
const zlib = require('zlib')
const readStream = fs.createReadStream('read.txt')
const writeStream = fs.createWriteStream('read.txt.gz')
const gzip = zlib.createGzip()
readStream.pipe(gzip).pipe(writeStream)    //read < compress < write
console.log("File is compressed")