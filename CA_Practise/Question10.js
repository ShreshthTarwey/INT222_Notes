const express = require('express');
const EventEmitter = require('events');

const app = express();
const notifications = new EventEmitter();

app.use(express.urlencoded({extended:true}));

// Listener for login event
notifications.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});

// Show simple login form
app.get("/", (req, res) => {
    res.send(`
        <form action="/login" method="post">
            <input type="text" name="username" placeholder="Enter username">
            <button>Login</button>
        </form>
    `);
});

// /login route - emit event here
app.post("/login", (req, res) => {
    const username = req.body.username;
    
    // Emit event
    notifications.emit("login", username);

    res.send(`Welcome ${username}! Check server console.`);
});

app.listen(3000, () => {
    console.log("http://localhost:3000");
});
