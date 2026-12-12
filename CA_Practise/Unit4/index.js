const mongoose = require('mongoose');

const express = require('express');
require('../../loadEnv')(__dirname);

const app = express();

app.use(express.urlencoded({extended: true}));

app.use(express.json());


mongoose.connect(process.env.MONGO_URI_COMPANY2)
    .then(()=>console.log("Database Connected"))
    .catch((err)=>console.log("Error while connecting to database"));

const empSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    dept: {
        type: String,
        default: "General"
    },
    salary: {
        type: Number,
        required: true
    }
});

const Employee = mongoose.model("Employee", empSchema);


app.get('/', async(req, res)=>{
    res.sendFile(__dirname + '/index.html');
});

app.post('/create', async(req, res)=>{
    const name1 = req.body.name;
    const dept1 = req.body.dept;
    const salary1 = req.body.salary;
    const myEmp = new Employee({
        name: name1,
        dept: dept1,
        salary: salary1
    });
    await myEmp.save();
    res.send("<h1>saved</h1><a href='/'>Go Back</a>");
});


app.get('/emps', async(req,res)=>{
    const list = await Employee.find();
    // res.send(`<h1>Data</h1>`)
    let html = "<h1>Data</h1><ul>";
    list.forEach((obj)=>{
        html += `<li>Name: ${obj.name} | Dept: ${obj.dept} | Salary: ${obj.salary} |ID: ${obj._id}</l1> <form method='post' action='/delete/${obj._id}'><button>Delete</button></form>`;
    });
    html+="</ul><a href='/'>GO Back</a>";
    res.send(html);
});

app.post('/update', async(req,res)=>{
    const name1 = req.body.name;
    const salary1 = req.body.salary;
    await Employee.updateOne(
        {name: name1},
        {$set: {salary: salary1}}
    );
    res.send("<h1>Success</h1><a href='/'>Go Back</a>");
});

app.post('/delete/:id', async(req, res)=>{
    const id = req.params.id;
    await Employee.findByIdAndDelete(id);
    res.send("<h1>Success</h2><a href='/'>Go Back</a>");
})


app.listen(8000, ()=>{
    console.log("http://localhost:8000");
});