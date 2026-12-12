const express = require('express')

const {body , validationResult} = require('express-validator')


const app = express();
app.use(express.urlencoded({ extended: true }));


app.get("/" , (req,res)=>{
    res.send(`
        <form action="/validate" method="post">

        <input type="text" name="name" id="name">
        <input type= "email" name="email">
        <input type="password" name="password" id="password">
        <Button>Submit</Button>
    </form>
        `);
})

app.post("/validate", [
    body("name").isLength({min : 3}).withMessage("Error in name"),
    body("email").isEmail().withMessage("Error in email"),
    body("password").isLength({min:6}).withMessage("Error in password")
], (req, res)=>{
    const error = validationResult(req);
    if(!error.isEmpty()){
        res.send(error.array());
    }
    else{
        res.send(`Name is ${req.body.name}, mail is ${req.body.email}`)
    }
})

app.listen(3000, ()=>{
    console.log("http://localhost:3000")
})