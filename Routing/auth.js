const express = require('express');

const router = express.Router();

router.get('/auth', (req,res)=>{
    res.send(`<a href="/auth2/login">Login</a>`);
})

router.get('/login', (req,res)=>{
    res.send(`This is login page`);
})

module.exports = router;