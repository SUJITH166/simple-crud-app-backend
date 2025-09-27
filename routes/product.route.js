const express=require('express');
const { getProduct, getProducts,createProducts,updateProduct,deleteProduct } = require('../controllers/product.controller');
// const {getroduct}=require('../controllers/product.controller.js')
const router=express.Router();




router.get('/',getProducts)
router.get('/:id',getProduct)
router.post('/',createProducts)
router.put('/:id',updateProduct)
router.delete('/:id',deleteProduct)

module.exports =router;

