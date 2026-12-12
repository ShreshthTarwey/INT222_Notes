const http = require('http');

const express = require('express');
const { ResultWithContextImpl } = require('express-validator/lib/chain');

const app = express();

const {Server} = require('socket.io');

const server = http.createServer(app);

const io = new Server(server);

io.on('connection', (socket)=>{
    socket.broadcast.emit(`New user joined on ${socket.id}`);
    socket.on('message', (message)=>{
        io.emit('user-message', message);
    });
});


app.get('/', (req,res)=>{
    res.sendFile(__dirname + '/index.html');
});

server.listen(8000, ()=>{
    console.log("http://localhost:8000");
});
