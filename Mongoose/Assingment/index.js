const mongoose = require('mongoose');
const express = require('express');
const path = require('path');
require('../../loadEnv')(__dirname);

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGO_URI_COMPANY)
    .then(() => console.log("Connected to Database"))
    .catch((err) => console.log("Error in connecting", err))

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    department: {
        type: String,
        default: "General"
    },
    salary: {
        type: Number,
        required: true
    }
});

const Employee = mongoose.model("Employee", employeeSchema);

app.get('/', async (req, res) => {
    const fullPath = path.join(__dirname, '/index.html');
    res.sendFile(fullPath);
})

app.post('/hire', async (req, res) => {
    const name1 = req.body.name;
    const dept = req.body.dept;
    const salary1 = req.body.salary;
    const newEmp = new Employee({
        name: name1,
        department: dept,
        salary: salary1
    });
    try {
        await newEmp.save();
        res.status(200).send("<h1>Success in saving</h1><a href='/'>Go Back</a>")
    }
    catch {
        res.status(404).send("<h1>Error in saving</h1><a href='/'>Go Back</a>")
    }
});

app.get('/staff', async (req, res) => {
    const employees = await Employee.find();
    let html = "<h1>Employees</h1><ul>";
    employees.forEach((emp) => {
        html += `<li>
        <b>Name: </b>${emp.name} | 
        <b>Dept: </b>${emp.department} |
        <b>Salary: </b>${emp.salary}
        </li>
        `
    });
    html += "</ul><a href='/'>Go Back</a>";
    res.send(html);
})

app.post('/promote', async (req, res) => {
    const n = req.body.name;
    const newSalary = req.body.salary;
    try {
        await Employee.updateOne(
            { name: n },
            { $set: { salary: newSalary } }
        );
        res.status(200).send(`<h1>Updated ${n}</h1><a href = '/'>Go Back</a>`);
    }
    catch {
        res.status(404).send(`<h1>Error</h1><a href='/'>Go Back</a>`);
    }

})


app.post('/fire', async(req, res)=>{
    const n = req.body.name;
    try{
        await Employee.deleteOne({
            name: n
        })
        res.status(200).send(`<h1>Deleted ${n}</h1><a href='/'>Go Back</a>`);
    }
    catch{
        res.status(404).send(`<h1>Error!!!</h1><a href='/'>Go Back</a>`);
    }
})



app.listen(8000, () => {
    console.log("http://localhost:8000");
})


