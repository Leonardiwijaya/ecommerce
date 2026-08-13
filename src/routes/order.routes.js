import express from 'express';

import {
    cancelOrder,
    checkout,
    getOrders,
    getOrderById,
} from '../controllers/order.controller.js';

import { orderParamSchema } from '../validators/order.validator.js';
import validate from '../middlewares/validate.middleware.js';

import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/checkout', auth, checkout);
router.get('/', auth, getOrders);
router.get('/:id', auth, validate(orderParamSchema, "params"), getOrderById);
router.patch('/:id/cancel', auth, validate(orderParamSchema, "params"), cancelOrder);

export default router;