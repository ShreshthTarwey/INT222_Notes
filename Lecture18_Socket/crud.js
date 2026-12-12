const express = require('express')

const app = express()

app.use(express.json()) //Json data

app.use(express.urlencoded({extended : true}))

//data

let students = [
    {
        id : 1,
        name : "abc",
        course : "CSE"
    },

    {
        id:2,
        name: "xyz",
        course: "MBA"
    }
]

//Read this data

app.get("/students", (req , res)=>{
    res.json(students)
})

//Adding data

app.post("/addStudent", (req,res)=>{
    const {id, name, course} = req.body;
    students.push({id,name,course})
    res.json(students);
})


//Updating Data

app.put("/students/:id", (req ,res)=>{
    const id = parseInt(req.params.id)
    let student = students.find(s => s.id === id)

    if(!student){
        res.status(404).send("Student not found");
    }
    student.name = req.body.name
    student.course = req.body.course;
    res.json(student);
     
})

//read data as per id
app.get("/students/:id", (req, res)=>{
    const id = parseInt(req.params.id)
    const student = students.filter((students)=> students.id === id);

    if(!student){
        res.status(404).send("Student not found");
    }

    res.json(student);


})

//DELETE THE DATA
app.delete("/student/:id", (req, res)=>{
    const id = parseInt(req.params.id);
    const index = students.findIndex(s=> s.id === id);

    if(index === -1){
        res.status(404).send("Student not found")
    }

    students.splice(index, 1);
    res.send("Student Found");

})


app.listen(3000, ()=>{
    console.log("Server listening at http://localhost:3000")
})