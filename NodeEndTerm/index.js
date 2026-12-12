//Importing required modules----------------------------------------

const express = require('express');

const mongoose = require('mongoose');
require('../loadEnv')(__dirname);

const app = express();

//Using Required Middlewares--------------------------------------

app.use(express.json());

app.use(express.urlencoded({extended: true}));

//Database Part-------------------------------------------------

mongoose.connect(process.env.MONGO_URI_COMPANY || process.env.URL)
    .then(()=>console.log("Database Connected"))
    .catch((err)=>console.log(err));

const Course = new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    instructor:{
        type: String
    },
    students: {
        type: [String]
    },
    createdAt: {
        type: Date,
        default: Date.now()
    }
});

const CourseM = mongoose.model("Course", Course);

//Creating Routes ----------------------------------------------------


app.get('/', (req, res)=>{
    res.sendFile(__dirname + '/index.html');
});

app.post('/create', async(req, res)=>{
    const title1 = req.body.title;
    const inst = req.body.inst;
    const stud = ["Stud1", "Stud2"];
    try{
        const newC = new CourseM({
            title: title1,
            instructor: inst,
            students: stud
        });
        await newC.save();
        res.send("<h1>Saved</h1>");
    }catch(err){
        console.log(err);
        res.send("<h1>Error is there</h1>");
    }
})



app.get('/read', async(req, res)=>{
    try{
        const result = await CourseM.find();
        // res.json(result);


        //Isko likh rhe hai kiyuki time baccha hua hai
        let html = "<h1>Data</h1><ul>";
        result.forEach((obj)=>{
            html += `<li>Title: ${obj.title} | Instructor: ${obj.instructor}`;
        });
        html+="</ul><a href = '/'>Go Back</a>";
        res.send(html);
    }
    catch(err){
        console.log(err);
        res.send("Error");
    }
});

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
});

