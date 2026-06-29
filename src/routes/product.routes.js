import express from 'express';

import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} from '../controllers/product.controller.js';

import { validateCreateProduct } from '../middlewares/validateCreateProduct.middleware.js';
import { validateUpdateProduct } from '../middlewares/validateUpdateProduct.middleware.js';

const router = express.Router();

router.get('/', getProducts);

router.get('/:id', getProductById);

router.post('/', validateCreateProduct, createProduct);

router.put('/:id', validateUpdateProduct, updateProduct);

router.delete('/:id', deleteProduct);

export default router;