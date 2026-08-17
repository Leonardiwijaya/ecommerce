import asyncHandler from "../utils/asyncHandler.js";
import * as paymentService from "../services/payment.service.js";

export const createPayment = asyncHandler(async (req, res) => {
    const { order_id, method } = req.validated.body;

    const payment = await paymentService.createPayment(
        req.user.id,
        order_id,
        method
    );

    res.status(201).json(payment);
});

export const pay = asyncHandler(async (req, res) => {
    const { id } = req.validated.params;

    const payment = await paymentService.pay(
        req.user.id,
        id
    );

    res.json(payment);
});

export const webhook = asyncHandler(async (req, res) => {
    const { payment_id, status } = req.validated.body;

    await paymentService.handleWebhook(
        payment_id,
        status
    );

    res.json({
        message: 'Webhook processed successfully',
    });
});