var express = require('express')
var obj = new express()

//custom middleware
var log = (req, res, next) => {
    console.log("first middleware working")
    next()
}
obj.use(log)

//handle the route
obj.get('/', (req, res) => {
    res.send("middleware second example")
})

//second middleware     -> custom middleware chain
obj.use((req, res, next) => {
    console.log("second middleware working")
    next()
})

//start the server 
obj.listen(3000, () => {
    console.log("running in port http://localhost:3000/");
})