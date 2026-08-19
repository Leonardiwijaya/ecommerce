import express from 'express';

import {
    cancelOrder,
    checkout,
    getOrders,
    getOrderById,
    processOrder,
    completeOrder
} from '../controllers/order.controller.js';

import { orderParamSchema, orderQuerySchema } from '../validators/order.validator.js';
import validate from '../middlewares/validate.middleware.js';
import { admin } from '../middlewares/admin.middleware.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/checkout', auth, checkout);
router.get('/', auth, validate(orderQuerySchema, 'query'), getOrders);
router.get('/:id', auth, validate(orderParamSchema, "params"), getOrderById);
router.patch('/:id/cancel', auth, validate(orderParamSchema, "params"), cancelOrder);
router.patch('/:id/process', auth, admin, validate(orderParamSchema, 'params'), processOrder);
router.patch('/:id/complete', auth, admin, validate(orderParamSchema, 'params'), completeOrder);

export default router;