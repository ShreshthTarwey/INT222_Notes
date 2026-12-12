const express = require('express')   //import module
const app = express()  //ocject creation
const port = 8080

//define the root for the get requests to the root url
app.get('/', (req,res) => {
    res.send("Hello this is express")
})

//start the server 
app.listen(port, () => {
    console.log("The server is running")
})