const fs = require('fs')

const zlib = require('zlib')

const readStream = fs.createReadStream("read.txt.gz");

const writeStream = fs.createWriteStream("write2.txt");

const gunzip = zlib.createGunzip()

//pipe -> read -> decompress -> write

readStream.pipe(gunzip).pipe(writeStream);

console.log("Decompressed successfully!!!")