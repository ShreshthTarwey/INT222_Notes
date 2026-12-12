const fs = require('fs');
const zlib = require('zlib');

/* ---------- Compress ---------- */
const readStream = fs.createReadStream("data.txt", "utf-8");
const writeStream = fs.createWriteStream("data2.txt.gz");
const gzip = zlib.createGzip();

readStream.pipe(gzip).pipe(writeStream);

writeStream.on('finish', () => {
    console.log("Compression done");

    /* ---------- Decompress ---------- */
    const readStream2 = fs.createReadStream("data2.txt.gz");
    const writeStream2 = fs.createWriteStream("data2.txt");
    const gunzip = zlib.createGunzip();

    readStream2.pipe(gunzip).pipe(writeStream2);
});
