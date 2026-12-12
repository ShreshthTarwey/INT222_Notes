const express = require('express')
const { BrowserRouter } = require('react-router-dom')

const app = express() //Object Creation
const { body, validationResult } = require('express-validator'); // ✅ Import properly
app.use(express.urlencoded({extended:true}))

app.get('/', (req,res) => {

    res.send(`
        <form action = "/submit" method="post">
        <input type = "text" name ="name" placeholder = "Enter your name"><br><br>
        <input type = "email" name ="email" placeholder = "Enter your email"><br><br>
        <input type = "text" name ="dept" placeholder = "Enter your department"><br><br>
        <input type = "text" name ="section" placeholder = "Enter your section"><br><br>
        <input type = "text" name ="rollno" placeholder = "Enter your roll number"><br><br>
        <input type = "text" name ="address" placeholder = "Enter your address"><br><br>
        <button type = "submit">SEND</button>
        </form>
        `)

})

app.post('/submit', [
    body('name').isLength({min: 8}).withMessage("Name should be greated than five"),
    body('email').isEmail().trim().withMessage("Email wrong"),
    body('dept').isLength({min: 4}).withMessage("Wrong Dept"),
    body('section').isLength({min: 4}).withMessage("Wrong Section"),
    body('rollno').isLength({min: 8}).withMessage("Wrong Roll"),
    body('address').isLength({min: 8}).withMessage("Wrong Address")


],(req, res) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        res.json(errors)
    }
    else
  res.send(`HELLO ${req.body.name}\nYour Dept is ${req.body.dept}\nYour email is ${req.body.email}\nYour section is ${req.body.section}\nYour roll no is ${req.body.rollno}\nYour address is ${req.body.address}`);
});

app.listen(3000, ()=>{
    console.log("Server running at http://localhost:3000")
})
