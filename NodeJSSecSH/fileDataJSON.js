//this only prints the data in the server 

// const express = require('express')
// const app = express()

// app.get('/', (req, res) => {
//     const user = {
//         name: "Sreyansh",
//         age: 21,
//         dept: "cse",
//     }

//     res.json(user)
// })

// app.listen(3000, () => {
//     console.log("Server running in port http://localhost:3000/")
// })




//this prints the data in the server as well as json file

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const filePath = path.join(__dirname, 'user.json');

app.get('/', (req, res) => {
    // Step 1: Make sure file exists
    if (!fs.existsSync(filePath)) {
        const defaultUser = { name: "Sreyansh", age: 21, dept: "cse" };
        fs.writeFileSync(filePath, JSON.stringify(defaultUser, null, 2));
    }

    // Step 2: Read file
    const raw = fs.readFileSync(filePath, 'utf8');

    // Step 3: If empty -> reset file
    if (!raw.trim()) {
        const defaultUser = { name: "Sreyansh", age: 21, dept: "cse" };
        fs.writeFileSync(filePath, JSON.stringify(defaultUser, null, 2));
        return res.json(defaultUser);
    }

    // Step 4: Try parsing safely
    let data;
    try {
        data = JSON.parse(raw);
    } catch (err) {
        console.log("Corrupted JSON. Resetting...");
        data = { name: "Sreyansh", age: 21, dept: "cse" };
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    }

    console.log(data);
    res.json(data);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000/");
});
