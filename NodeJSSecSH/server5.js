// create a static route in which user should be able to read a text file , 
// user should be able to write and print json on both file and server and 
// user should be able to operate 3 different html pages 



const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;

// helper function to serve html files
function serveHTML(res, filename) {
    const filePath = path.join(__dirname, 'public', filename);
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('<h1>404 Page Not Found</h1>');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        }
    });
}

// create server
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const method = req.method;

    // route handling
    if (parsedUrl.pathname === '/' || parsedUrl.pathname === '/home') {
        serveHTML(res, 'home.html');
    }

    else if (parsedUrl.pathname === '/about') {
        serveHTML(res, 'about.html');
    }

    else if (parsedUrl.pathname === '/contact') {
        serveHTML(res, 'contact.html');
    }

    // READ text file route
    else if (parsedUrl.pathname === '/read-text' && method === 'GET') {
        const filePath = path.join(__dirname, 'data.txt');
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error reading text file');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/plain' });
                res.end(`File content:\n\n${data}`);
            }
        });
    }

    // WRITE JSON route
    else if (parsedUrl.pathname === '/write-json' && method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const jsonData = JSON.parse(body);

                // log JSON on server console
                console.log("Received JSON:", jsonData);

                const filePath = path.join(__dirname, 'data.json');
                fs.writeFile(filePath, JSON.stringify(jsonData, null, 4), (err) => {
                    if (err) {
                        res.writeHead(500, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({ message: 'Error writing JSON' }));
                    } else {
                        res.writeHead(200, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify({
                            message: 'JSON written successfully',
                            data: jsonData
                        }));
                    }
                });
            } catch (err) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'Invalid JSON format' }));
            }
        });
    }

    // Default - 404
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>');
    }
});

// start server
server.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});
