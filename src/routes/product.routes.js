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
import authorize from '../middlewares/authorization.middleware.js';

const router = express.Router();

router.get('/', validate(productQuerySchema, 'query'), getProducts);

router.get('/:id', validate(productParamSchema, 'params'), getProductById);

router.post('/', auth, authorize('ADMIN'), validate(createProductSchema, 'body'), createProduct);

router.put('/:id', auth, authorize('ADMIN'), validate(productParamSchema, 'params'), validate(updateProductSchema, 'body'), updateProduct);

router.delete('/:id', auth, authorize('ADMIN'), validate(productParamSchema, 'params'), deleteProduct);

export default router;