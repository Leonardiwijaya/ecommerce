import NotFoundError from "../errors/NotFoundError.js";
import ValidationError from "../errors/ValidationError.js";
import * as cartRepository from "../repositories/cart.repository.js";
import * as productRepository from "../repositories/product.repository.js";

export const getCart = async (user_id) => {
    const cart = await cartRepository.findCartWithItems(user_id);

    if (!cart) {
        throw new NotFoundError("Cart not found");
    }

    return cart;
};

export const addItem = async (user_id, product_id, quantity) => {
    let cart = await cartRepository.findCartByUserId(user_id);

    if (!cart) {
        cart = await cartRepository.createCart(user_id);
    }

    const product = await productRepository.findById(product_id);

    if (!product) {
        throw new NotFoundError("Product not found");
    }

    if (product.stock < quantity) {
        throw new ValidationError("Insufficient stock");
    }

    const cartItem = await cartRepository.findCartItem(
        cart.id,
        product_id
    );

    if (cartItem) {
        return cartRepository.updateCartItem(
            cartItem.id,
            {
                quantity: cartItem.quantity + quantity,
            }
        );
    }

    return cartRepository.createCartItem({
        cart_id: cart.id,
        product_id,
        quantity,
    });
};

export const updateItem = async (user_id, cart_item_id, quantity) => {
    const cart = await cartRepository.findCartByUserId(user_id);

    if (!cart) {
        throw new NotFoundError("Cart not found");
    }

    const cartItem = await cartRepository.findCartItemById(cart_item_id, user_id);

    if (!cartItem) {
        throw new NotFoundError("Cart item not found");
    }

    if (cartItem.cart_id !== cart.id) {
        throw new NotFoundError("Cart item not found");
    }

    const product = await productRepository.findById(
        cartItem.product_id
    );

    if (!product) {
        throw new NotFoundError("Product not found");
    }

    if (product.stock < quantity) {
        throw new ValidationError("Insufficient stock");
    }

    return cartRepository.updateCartItem(
        cart_item_id,
        {
            quantity,
        }
    );
};

export const removeItem = async (user_id, cart_item_id) => {
    const cart = await cartRepository.findCartByUserId(user_id);

    if (!cart) {
        throw new NotFoundError("Cart not found");
    }

    const cartItem = await cartRepository.findCartItemById(cart_item_id, user_id);

    if (!cartItem) {
        throw new NotFoundError("Cart item not found");
    }

    if (cartItem.cart_id !== cart.id) {
        throw new NotFoundError("Cart item not found");
    }

    await cartRepository.deleteCartItem(cart_item_id);
};