const http = require('http');

const express = require('express');

const path = require('path');

const {Server} = require('socket.io');

const app = express();

const server = http.createServer(app);
const io = new Server(server);

//Handeling Socket.io connection


io.on('connection', (socket)=>{
    // console.log(`A new user is connected ${socket.id}`);

    socket.broadcast.emit('newUser', `A new user connected with ID: ${socket.id}`);

    // io.emit('newUser', (`A new user is connected, is is ${socket.id}`));
    socket.on('user-message', message=>{
        // console.log("This is the message ---->", message);
        io.emit('message', message);
    })
})


app.get('/', (req, res)=>{
    const fullpath = path.join(__dirname, 'index.html');
    res.sendFile(fullpath);
})

server.listen(8000, ()=>{
    console.log(`Server running at http://localhost:8000`);
})

