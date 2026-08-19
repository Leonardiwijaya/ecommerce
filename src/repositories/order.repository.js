import prisma from "../config/prisma.js";

export const createOrder = (data) => {
    return prisma.order.create({
        data: data
    })
};

export const createOrderItem = (data) => {
    return prisma.orderItem.create({
        data: data
    })
};

export const findOrderById = (id, user_id) => {
    return prisma.order.findFirst({
        where: {
            id,
            user_id,
        },
        include: {
            items: {
                select: {
                    id: true,
                    quantity: true,
                    price: true,
                    product: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            },
        },
    });
};

export const findOrdersByUserId = (user_id, skip, take) => {
    return prisma.order.findMany({
        where: {
            user_id,
        },
        skip,
        take,
        include: {
            items: {
                select: {
                    id: true,
                    quantity: true,
                    price: true,
                    product: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            },
        },
        orderBy: {
            created_at: 'desc',
        },
    });
};

export const findOrderForUpdate = (id, user_id) => {
    return prisma.order.findFirst({
        where: {
            id,
            user_id,
        },
        include: {
            items: true,
        },
    });
};

export const updateOrderStatus = (tx, id, status) => {
    return tx.order.update({
        where: {
            id,
        },
        data: {
            status,
        },
    });
};

export const markAsPaid = (tx, id) => {
    return tx.order.update({
        where: {
            id,
        },
        data: {
            status: "PAID",
        },
    });
};

export const updateStatus = (id, status) => {
    return prisma.order.update({
        where: {
            id,
        },
        data: {
            status,
        },
    });
};

export const countOrdersByUserId = (user_id) => {
    return prisma.order.count({
        where: {
            user_id,
        },
    });
};