const express = require('express');
const { createProduct, getProducts, getProductBYId, deleteProduct, updateProduct } = require('../contollers/productController');
const router = express.Router();

router.post('/create', createProduct);
router.get('/', getProducts);
router.get('/:id', getProductBYId);
router.delete('/:id', deleteProduct);
router.put('/:id', updateProduct); // Assuming updateProduct is defined in productController.js

module.exports = router;