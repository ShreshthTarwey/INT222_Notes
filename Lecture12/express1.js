const express = require('express')

const app = express() ///Object creation

const port = 3000
//define the route for the request to root URL


app.get('/', (req,res) => {
    res.send("Hello this is express")
})

//Start the server

app.listen(port,()=>{
    console.log("THe Server is running at http://localhost:3000");
})