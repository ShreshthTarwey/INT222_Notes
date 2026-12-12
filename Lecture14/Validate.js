const express = require('express')

const App = express();

const {body, validationResult} = require('express-validator')

App.use(express.urlencoded({extended:true}))

App.get('/', (req,res)=>{
    res.send(`
        <form action="/validateData" method="post">
        <label>Email</label>
        <input type="email" name="email"><br>
        <label>Password</label>
        <input type="password" name="password"><br>
        <input type="text" name="username"><br>
        <input type="submit" value="submit">
        </form>
        `)  
})


App.post('/validateData', [
    body('email').isEmail().trim().normalizeEmail().withMessage('email should be correct'),
    body('password').isLength({min: 8}).withMessage('password should be of 8 characters'),
    body('username').trim().isLength({min: 5}).withMessage('username not correct')
], (req, res) =>{
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        res.json(errors)
    } else{
        res.send("Form Validation is successfull")
    }
}




)

App.listen(3000, ()=>{
    console.log("Server running at http://localhost:3000")
})