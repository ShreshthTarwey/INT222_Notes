const mongoose = require('mongoose');
const express = require('express');
const path = require('path');
require('../loadEnv')(__dirname);

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));




mongoose.connect(process.env.MONGO_URI_LIBRARY)
    .then(() => console.log("Connected to Database"))
    .catch((err) => console.log("Error", err))

const bookSchema = new mongoose.Schema({
    title: String,
    pages: {
        type: Number,
        required: true
    }
});

const Book = mongoose.model("Book", bookSchema);

async function main() {

    app.get('/', async(req, res)=>{
        const fullPath = path.join(__dirname + '/index.html');
        res.sendFile(fullPath);
    })

    app.post('/create', async(req, res)=>{
        const title1 = req.body.title;
        const pages1 = req.body.pages;
        const newBook = new Book({
            title: title1,
            pages: pages1
        });
        try{
            await newBook.save();
            res.status(200).send("<h1>Book Saved Successfully! ✅</h1><a href='/'>Go Back</a>");
        }
        catch{
            res.status(404).send("<h1>Error in Saving book</h1><a href = '/'>Go Back</a>");
        }
    });
    app.listen(8000, ()=>{
        console.log("Server listening at http://localhost:8000");
    })    
   
};

main();