import * as orderService from '../services/order.service.js';
import asyncHandler from '../utils/asyncHandler.js';

export const checkout = asyncHandler(async (req, res) => {
    const order = await orderService.checkout(req.user.id);

    res.status(201).json(order);
});

export const getOrders = asyncHandler(async (req, res) => {
    const { page, limit } = req.validated.query;

    const orders = await orderService.getOrders(
        req.user.id,
        page,
        limit
    );

    res.json(orders);
});
export const getOrderById = asyncHandler(async (req, res) => {
    const { id } = req.validated.params;

    const order = await orderService.getOrderById(
        req.user.id,
        id
    );

    res.json(order);
});

export const cancelOrder = asyncHandler(async (req, res) => {
    const { id } = req.validated.params;

    const order = await orderService.cancelOrder(
        req.user.id,
        id
    );

    res.json(order);
});

export const processOrder = asyncHandler(async (req, res) => {
    const { id } = req.validated.params;

    const order = await orderService.processOrder(id);

    res.json(order);
});

export const completeOrder = asyncHandler(async (req, res) => {
    const { id } = req.validated.params;

    const order = await orderService.completeOrder(id);

    res.json(order);
});

