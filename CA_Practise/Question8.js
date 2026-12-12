const express = require('express')
const cookieParser = require('cookie-parser')

const app = express();

app.use(cookieParser());

// /counter route
app.get("/counter", (req, res) => {

    // read old value
    let count = req.cookies.count ? parseInt(req.cookies.count) : 0;

    // increment
    count++;

    // store again in cookie
    res.cookie("count", count);

    // display message
    res.send(`Visited ${count} times`);
});

app.listen(3000, () => {
    console.log("http://localhost:3000");
});
