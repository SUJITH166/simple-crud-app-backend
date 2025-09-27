require('dotenv').config();
const express=require("express");
const app=express();
const mongoose = require("mongoose");
const Product= require("./models/product.model.js");
const productsRoute=require('./routes/product.route.js')


// const Product = require("./models/product.model.js");
app.use(express.json());

const DB_USER = process.env.DB_USER;
const DB_PASSWORD = encodeURIComponent(process.env.DB_PASSWORD); // encode special chars
const DB_NAME = process.env.DB_NAME;
const HOST = process.env.MONGO_HOST;


const MONGO_URI = `mongodb+srv://${DB_USER}:${DB_PASSWORD}@${HOST}/${DB_NAME}?retryWrites=true&w=majority&appName=SimpleDB`;

app.get('/',(req,res)=>{
    res.send("HEllo from Node API")
});

app.use('/api/product',productsRoute);

mongoose.connect(MONGO_URI)
.then(()=>{
    console.log("Connected to database");

    app.listen(3000,(req,res)=>{
    console.log("Server is running in port 3000");
});
})
.catch(()=>{
    console.log("Connection failed!!");
})
// app.get('/api/product/:id',async(req,res)=>{
//     try{
//         const {id}=req.params;
//         const products=await Product.findById(id);
//         res.status(200).json(products);
//     }
//     catch{
//         res.status(500).json({message:error.message})
//     }
// });

// app.post('/api/product',async (req,res)=>{
//     // console.log(req.body)
//     try{
//         const product= await Product.create(req.body);
//         res.status(200).json(product);
//     }
//     catch{
//         res.status(500).json({message:error.message});
//     }
// });

// app.put('/api/product/:id',async(req,res)=>{
//     try{
//         const {id}=req.params;
//         const product=await Product.findByIdAndUpdate(id,req.body,{new:true,runValidators:true});
//         //runValidators-> name,price [required:true(name) ,min:0(price)]

//         if(!product)
//         {
//             return res.status(404).json({message:"Product not found"});
//         }
       
//         res.status(200).json(product);
         // const updatedproduct=await Product.findById(id); /--->not needed
        // res.status(200).json(updatedproduct); this will update the old value without the use of 'new:true'/---> not needed

//     }
//     catch(error){
//         res.status(500).json({message:error.message})
//     }
// });

// app.delete('/api/product/:id',async(req,res)=>{
//    try{
//      const {id}=req.params;
//     const product=await Product.findByIdAndDelete(id);
//     if(!product)
//     {
//         return res.status(404).json({message:"product not found"})
//     }
//     res.status(200).json({message:"product deleted successfully"})
//    }
//    catch(error){
//         res.status(500).json({message:error.message})
//    }
// })

