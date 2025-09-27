// const express=require("express")
const Product=require('../models/product.model.js')
const getProducts=async (req,res)=>{
    try{
        const products=await Product.find({});
        res.status(200).json(products);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};

const getProduct=async (req,res)=>{
    // const {id}=req.params;
    try{
        const {id}=req.params;
        const products=await Product.findById(id);
        res.status(200).json(products);
    }
     catch(error){
        res.status(500).json({message:error.message});
    }
}

const createProducts=async (req,res)=>{
    try{
        const products=await Product.create(req.body);
        res.status(200).json(products)
    }
    catch(error){
        res.status(404).json({message:error.message})
    }
}
const  updateProduct=async (req,res)=>{
    try{
        const {id}=req.params;
        const products=await Product.findByIdAndUpdate(id,req.body,{new:true});
      
        if(!products){
            return res.status(404).json({message:"Product not found"})
        }
          res.status(200).json(products);
    }
    catch(error){
        res.status(404).json({message:error.message})
    }
}
const deleteProduct=async(req,res)=>{
   try{
     const {id}=req.params;
    const product=await Product.findByIdAndDelete(id);
    if(!product)
    {
        return res.status(404).json({message:"product not found"})
    }
    res.status(200).json({message:"product deleted successfully"})
   }
   catch(error){
        res.status(500).json({message:error.message})
   }
}
module.exports={
    getProducts,getProduct,createProducts,updateProduct,deleteProduct
}