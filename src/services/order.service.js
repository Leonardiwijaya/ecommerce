import prisma from "../config/prisma.js";
import ConflictError from '../errors/ConflictError.js';
import NotFoundError from "../errors/NotFoundError.js";
import ValidationError from "../errors/ValidationError.js";
import { getPagination, getPaginationMeta } from '../utils/pagination.js';
import * as cartRepository from "../repositories/cart.repository.js";
import * as productRepository from "../repositories/product.repository.js";
import * as orderRepository from "../repositories/order.repository.js";

export const checkout = async (user_id) => {
    const cart = await cartRepository.findCartWithItems(user_id);

    if (!cart) {
        throw new NotFoundError("Cart not found");
    }

    if (cart.items.length === 0) {
        throw new ValidationError("Cart is empty");
    }

    const total = cart.items.reduce((sum, item) => {
        return sum + item.product.price * item.quantity;
    }, 0);

    return prisma.$transaction(async (tx) => {
        const order = await tx.order.create({
            data: {
                user_id,
                total,
            },
        });

        for (const item of cart.items) {
            const result = await productRepository.decreaseStock(
                tx,
                item.product_id,
                item.quantity
            );

            if (result.count === 0) {
                throw new ValidationError(
                    `Insufficient stock for ${item.product.name}`
                );
            }

            await tx.orderItem.create({
                data: {
                    order_id: order.id,
                    product_id: item.product_id,
                    quantity: item.quantity,
                    price: item.product.price,
                },
            });
        }

        await tx.cartItem.deleteMany({
            where: {
                cart_id: cart.id,
            },
        });

        return order;
    });
};

export const getOrders = async (user_id, page, limit) => {
    const { skip, take } = getPagination(page, limit);

    const [orders, total] = await Promise.all([
        orderRepository.findOrdersByUserId(
            user_id,
            skip,
            take
        ),
        orderRepository.countOrdersByUserId(user_id),
    ]);

    return {
        data: orders,
        meta: getPaginationMeta(
            page,
            limit,
            total
        ),
    };
};

export const getOrderById = async (user_id, order_id) => {
    const order = await orderRepository.findOrderById(order_id, user_id);

    if (!order) {
        throw new NotFoundError("Order not found");
    }

    return order;
};

export const cancelOrder = async (user_id, order_id) => {
    const order = await orderRepository.findOrderForUpdate(
        order_id,
        user_id
    );

    if (!order) {
        throw new NotFoundError("Order not found");
    }

    if (order.status !== "PENDING") {
        throw new ValidationError(
            "Only pending orders can be cancelled"
        );
    }

    return prisma.$transaction(async (tx) => {
        for (const item of order.items) {
            await productRepository.increaseStock(
                tx,
                item.product_id,
                item.quantity
            );
        }

        return orderRepository.updateOrderStatus(
            tx,
            order.id,
            "CANCELLED"
        );
    });
};

export const processOrder = async (order_id) => {
    const order = await orderRepository.findOrderById(order_id);

    if (!order) {
        throw new NotFoundError('Order not found');
    }

    if (order.status !== 'PAID') {
        throw new ConflictError(
            'Only paid orders can be processed'
        );
    }

    return orderRepository.updateStatus(
        order.id,
        'PROCESSING'
    );
};

export const completeOrder = async (order_id) => {
    const order = await orderRepository.findOrderById(order_id);

    if (!order) {
        throw new NotFoundError('Order not found');
    }

    if (order.status !== 'PROCESSING') {
        throw new ConflictError(
            'Only processing orders can be completed'
        );
    }

    return orderRepository.updateStatus(
        order.id,
        'COMPLETED'
    );
};

