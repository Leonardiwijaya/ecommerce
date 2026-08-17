import express from 'express';

import {
    createPayment,
    pay,
    webhook
} from '../controllers/payment.controller.js';
import { 
    createPaymentSchema,
    paymentParamSchema,
    paymentWebhookSchema
} from '../validators/payment.validator.js';
import validate from '../middlewares/validate.middleware.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('', auth, validate(createPaymentSchema, "body"), createPayment);
router.post("/:id/pay", auth, validate(paymentParamSchema, "params"), pay);
router.post('/webhook', validate(paymentWebhookSchema), webhook);

export default router;