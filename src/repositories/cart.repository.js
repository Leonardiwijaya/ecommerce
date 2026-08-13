import prisma from "../config/prisma.js";

export const findCartByUserId = (user_id) => {
    return prisma.cart.findUnique({
        where: {
            user_id
        }
    })
};

export const createCart = (user_id) => {
    return prisma.cart.create({
        data: {
            user_id
        }
    })
};

export const findCartItem = (cart_id, product_id) => {
    return prisma.cartItem.findUnique({
        where: {
            cart_id_product_id: {
                cart_id,
                product_id,
            },
        },
    });
};

export const findCartItemById = (id) => {
    return prisma.cartItem.findUnique({
        where: {
            id
        }
    })
};

export const createCartItem = (data) => {
    return prisma.cartItem.create({
        data: data
    })
};

export const updateCartItem = (id, data) => {
    return prisma.cartItem.update({
        where: {
            id
        },
        data: data
    })
};

export const deleteCartItem = (id) => {
    return prisma.cartItem.delete({
        where: {
            id
        }
    })
};

export const findCartWithItems = (user_id) => {
    return prisma.cart.findUnique({
        where: {
            user_id,
        },
        include: {
            items: {
                include: {
                    product: {
                        select: {
                            id: true,
                            name: true,
                            price: true,
                            stock: true,
                        },
                    },
                },
            },
        },
    });
};