const fs = require('fs')
const write = fs.createWriteStream("read.txt")
write.write("Hello JS, this is a write stream")
write.end()