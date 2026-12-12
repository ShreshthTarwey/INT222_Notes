const mongoose = require('mongoose');
require('../loadEnv')(__dirname);

mongoose.connect(process.env.MONGO_URI_DEFAULT)
    .then(()=>console.log("Connected to database"))
    .catch((err)=>console.log("Connection Failed", err))

const productSchema = new mongoose.Schema({
    name: String,
    price: {
        type: Number,
        required : true
    },
    inStock: Boolean
});

const Product = mongoose.model("Product", productSchema);

