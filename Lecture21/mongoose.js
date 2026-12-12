import express from 'express'
import mongoose from 'mongoose'
import path from 'path'
import { fileURLToPath } from 'url'
import {dirname} from 'path'
const app= express()
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)


const productSchema = new mongoose.Schema({
    name:String,
    price:Number
})

const Product = mongoose.model("products", productSchema)
mongoose.connect("mongodb://localhost:27017/")

app.use(express.urlencoded({extended:true}))
app.get("/", (req, res) =>
{
    res.sendFile(path.join(__dirname,'db.html'))
})

//CREATE 
app.post("/add", async(req, res) =>
{
    let data = new Product(req.body)
    let result = await data.save()

    res.send(`
        <h2>Product Added Successfully!</h2>
        <p><b>Name:</b>${result.name}</p>
        <p><b>Price:</b>${result.price}</p>
        <br><a href="/">GO BACK </a>
        `)
})

//READ

app.post("/read", async (req, res) =>
{
    let data = await Product.find()
    let table = `
    <h2>All Products</h2>
    <table border="1" cellpadding="10">
    <tr><th>Name</th><th>Price</th><th>Id</th></tr>
    `
    data.forEach(item =>
    {
        table += `<tr>
        <td>${item.name}</td>
        <td>${item.price}</td>
        <td>${item._id}</td> </tr> `
    })
    table +=`</table><br><a href="/">GO BACK</a>`
    res.send(table)
})

//UPDATE
app.post("/update", async (req, res) =>
{
    let result = await Product.updateOne(
      {_id:req.body.id},
      {$set: {name:req.body.name, price:req.body.price}}
    )

    res.send(`
        <h2>Product Updated</h2>
        <p>Matched: ${result.matchedCount}</p>
        <p>Modified: ${result.modifiedCount}</p>
        <br><a href ="/">GO BACK</a>
        `)
})

//DELETE 
app.post("/delete", async(req, res)=>
{
    let result = await Product.deleteOne({_id :req.body.id})

    res.send(
        `<h2>Product Deleted</h2>
        <p>Delete Count : ${result.deletedCount}</p>
        <br><a href="/">GO BACK</a>
        `
    )
})


app.listen(3000, () =>
{
    console.log("server is running")
})