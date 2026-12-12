app.all instead of app.use


app.get('/test', (req,res)=>{

})



app.post('/test', (req,res)=>{
    res.send("This is POST /test");
})

//Home page
app.get('/', (req, res)=>{
    res.send(`
        <a href="/test"
        `)
})