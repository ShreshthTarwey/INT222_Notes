const express = require('express')

const app = express();

app.use(express.json());

app.use(express.urlencoded({extended:true}));

const {body, validationResult} = require('express-validator');

app.get('/', (req,res)=>{
    res.send("<a href='/login'>Go</a>");
})

app.post('/login', [
    body('email').isEmail().withMessage("Field must me a email")
    .normalizeEmail()
    .trim()
    ,
    body('password').isLength({min: 8}).withMessage("Password must be of 8 digits")
    .trim()
],
(req, res)=>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        res.status(400).json(errors)
    }
    res.send("Success");
}
);

app.listen(8000, ()=>{
    console.log("http://localhost:8000");
});