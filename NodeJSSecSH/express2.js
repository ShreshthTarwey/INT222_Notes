const express = require('express')
const app = express()
const port = 8080

//form for the addition of two numbers 
app.get('/', (res, req) => {
    res.send(`
        <form action="/add" method="get>
            <input type="number" name="num1" placeholder="First Number">
            <input type="number" name="num2" placeholder="Second Number">
            <button type="submit" >ADD </button>
        </form>
        `) //creation of a form
})

//handle get request and show the result on page
app.get('/add', (res, req) => {
    const n1 = Number(req.query.num1)
    const n2 = Number(req.query.num2)
    const sum = n1+n2
    res.send(`<h2>Result: ${n1} + ${n2} = ${sum}</h2>`)
})

app.listen(port, () => {
    console.log('Server is running')
})