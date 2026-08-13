import express from 'express';

import {
    getCart,
    addItem,
    updateItem,
    removeItem
} from '../controllers/cart.controller.js';
import { 
    addCartItemSchema,
    updateCartItemSchema,
    cartParamSchema
} from '../validators/cart.validator.js';
import validate from '../middlewares/validate.middleware.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', auth, getCart);
router.post('/items', auth, validate(addCartItemSchema), addItem);
router.patch('/items/:id', auth, validate(cartParamSchema, 'params'), validate(updateCartItemSchema), updateItem);
router.delete('/items/:id', auth, validate(cartParamSchema, 'params'), removeItem);

export default router;