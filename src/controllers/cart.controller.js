import * as cartService from '../services/cart.service.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getCart = asyncHandler(async (req, res) => {
    const cart = await cartService.getCart(req.user.id);

    res.json(cart);
});

export const addItem = asyncHandler(async (req, res) => {

    const { product_id, quantity } = req.validated.body;

    const cart = await cartService.addItem(req.user.id, product_id, quantity)

    res.status(201).json(cart);
});

export const updateItem = asyncHandler(async (req, res) => {
    const { id } = req.validated.params;
    const { quantity } = req.validated.body;

    const cartItem = await cartService.updateItem(req.user.id, id, quantity);

    res.json(cartItem);
});

export const removeItem = asyncHandler(async (req, res) => {
    const { id } = req.validated.params;

    await cartService.removeItem(req.user.id, id);

    res.sendStatus(204);
});