const express = require('express');
const router = express.Router();

router.get('/profile',(req,res)=>{
    res.send("<h1>Hello Welcome to profile</h1><a href='/'>Go Back</a>");
});

module.exports = router;