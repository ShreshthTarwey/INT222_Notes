const http = require('http');
const fs = require('fs');

http.createServer((req, res) => {
    fs.readFile('Output.json', 'utf-8', (err, data) => {
        res.writeHead(200, { 'Content-Type': 'application/json' });

        if (err) {
            res.end(JSON.stringify({ error: "Error reading file" }));
        } else {
            res.end(data);
        }
    });
}).listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
