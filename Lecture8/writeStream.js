const fs = require('fs')

const write = fs.createWriteStream("write.txt")
write.write("Hello JS, the write stream")
write.end()