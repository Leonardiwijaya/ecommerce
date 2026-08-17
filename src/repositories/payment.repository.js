import prisma from "../config/prisma.js";

export const createPayment = (data) => {
    return prisma.payment.create({
        data,
    });
};

export const findPaymentById = (id) => {
    return prisma.payment.findUnique({
        where: {
            id,
        },
    });
};

export const findPaymentByOrderId = (order_id) => {
    return prisma.payment.findUnique({
        where: {
            order_id,
        },
    });
};

export const updatePayment = (id, data) => {
    return prisma.payment.update({
        where: {
            id,
        },
        data,
    });
};

export const markAsPaid = (tx, id) => {
    return tx.payment.update({
        where: {
            id,
        },
        data: {
            status: "PAID",
            paid_at: new Date(),
        },
    });
};

export const findPaymentWithOrder = (id) => {
    return prisma.payment.findUnique({
        where: {
            id,
        },
        include: {
            order: true,
        },
    });
};