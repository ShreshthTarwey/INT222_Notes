const insertUser = require('./insert_task');
const deleteUser = require('./deleteTask');
const getAllUsers = require('./read_task');
const updateUser = require('./update_task');
const path = require('path');

const express = require('express');

const app = express();

app.use(express.json());

app.use(express.urlencoded({extended: true}));


app.get('/', (req, res)=>{
    const fullPath = path.join(__dirname + '/index.html');
    res.sendFile(fullPath);
});


app.post('/add', async(req,res)=>{
    try{
        await insertUser(req.body.name, req.body.company, req.body.package);
        res.send("<h1>Added Sucessfully</h1><a href = '/'>Go Back</a>");
    }
    catch(err){
        console.log("Error in inserting: ", err);
    }
});

app.post('/update', async(req, res)=>{
    try{
        await updateUser(req.body.name, req.body.newpackage);
        res.send("<h1>Updated successfully</h1><a href = '/'>Go Back</a>");
    }catch (err){
        console.log("Error in updating: ", err);
    }
});

app.get('/read', async(req, res)=>{
    try{
        const result = await getAllUsers();
        let html = "<h1>This is the data</h1><ul>"
        result.forEach((obj)=>{
            html+=`<li>id: ${obj.id} | name: ${obj.student_name} | company: ${obj.company} | package: ${obj.package}`;
        });
        html += "</ul><a href='/'>Go Back</a>";
        res.send(html);
    }catch(err){
        console.log("Error in reading: ", err);
    }
});


// app.post('/')

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
})
