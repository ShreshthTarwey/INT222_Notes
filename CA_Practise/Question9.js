const express = require('express')

const session = require('express-session')

const app = express()

app.use(express.urlencoded({extended: true}));


app.use(session({
    secret: "key1",
    saveUninitialized:true,
    resave:false
}))

app.get("/", (req,res)=>{
     res.send(`
        <form action="/login" method="post">

        <input type="text" name="name" id="name">
        <button>Submit</button>
    </form>
        `)

})

app.post("/login", (req, res)=>{
    
    const name = req.body.name;
    req.session.name=name;
    res.send(`<a href="/profile">Profile</a>`)
   
   

})

app.get("/profile", (req, res)=>{
    if(!req.session.name){
        res.send(`<a href="/">Go Back</a>`)
    }
    else{
        res.send(`<p>${req.session.name}</p>
            <br>
            <a href="/logout">Logout</a>`)
    }
})

app.get("/logout", (req, res)=>{
    req.session.destroy(()=>{
        res.send(`Logout
            <a href="/">Go Back</a>`)
    });
})

app.listen(3000, ()=>{
    console.log("http://localhost:3000");
})