import express from 'express';

import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} from '../controllers/product.controller.js';
import { 
    createProductSchema,
    updateProductSchema,
    productParamSchema,
    productQuerySchema
} from '../validators/product.validator.js';
import validate from '../middlewares/validate.middleware.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', validate(productQuerySchema, 'query'), getProducts);

router.get('/:id', validate(productParamSchema, 'params'), getProductById);

router.post('/', auth, validate(createProductSchema, 'body'), createProduct);

router.put('/:id', auth, validate(productParamSchema, 'params'), validate(updateProductSchema, 'body'), updateProduct);

router.delete('/:id', auth, validate(productParamSchema, 'params'), deleteProduct);

export default router;