import prisma from "../config/prisma.js";
import NotFoundError from "../errors/NotFoundError.js";
import ConflictError from "../errors/ConflictError.js";
import * as paymentRepository from "../repositories/payment.repository.js";
import * as orderRepository from "../repositories/order.repository.js";

export const createPayment = async (
    user_id,
    order_id,
    method
) => {
    const order = await orderRepository.findOrderById(
        order_id,
        user_id
    );

    if (!order) {
        throw new NotFoundError("Order not found");
    }

    if (order.status !== "PENDING") {
        throw new ConflictError(
            "Order is not available for payment"
        );
    }

    const existingPayment =
        await paymentRepository.findPaymentByOrderId(order_id);

    if (existingPayment) {
        throw new ConflictError(
            "Payment already exists"
        );
    }

    const payment = await paymentRepository.createPayment({
        order_id,
        amount: order.total,
        method,
    });

    return payment;
};

export const pay = async (user_id, payment_id) => {
    const payment = await paymentRepository.findPaymentById(payment_id);

    if (!payment) {
        throw new NotFoundError("Payment not found");
    }

    const order = await orderRepository.findOrderById(
        payment.order_id,
        user_id
    );

    if (!order) {
        throw new NotFoundError("Payment not found");
    }

    if (payment.status !== "PENDING") {
        throw new ConflictError(
            "Payment is not available"
        );
    }

    if (order.status !== "PENDING") {
        throw new ConflictError(
            "Order is not available for payment"
        );
    }

    return prisma.$transaction(async (tx) => {
        const paidPayment = await paymentRepository.markAsPaid(
            tx,
            payment.id
        );

        await orderRepository.markAsPaid(
            tx,
            order.id
        );

        return paidPayment;
    });
};

export const handleWebhook = async (payment_id, status) => {
    const payment =
        await paymentRepository.findPaymentWithOrder(payment_id);

    if (!payment) {
        throw new NotFoundError('Payment not found');
    }

    if (payment.status !== 'PENDING') {
        throw new ConflictError(
            'Payment has already been processed'
        );
    }

    return prisma.$transaction(async (tx) => {
        if (status === 'PAID') {
            await tx.payment.update({
                where: {
                    id: payment.id,
                },
                data: {
                    status: 'PAID',
                    paid_at: new Date(),
                },
            });

            await tx.order.update({
                where: {
                    id: payment.order_id,
                },
                data: {
                    status: 'PAID',
                },
            });
        }

        if (status === 'FAILED') {
            await tx.payment.update({
                where: {
                    id: payment.id,
                },
                data: {
                    status: 'FAILED',
                },
            });
        }

        return payment;
    });
};