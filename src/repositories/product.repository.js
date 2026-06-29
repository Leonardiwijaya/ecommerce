import prisma from "../config/prisma.js";

export const findAll = () => {
    return prisma.product.findMany();
};

export const findById = (id) => {
    return prisma.product.findUnique({
        where: {
            id
        }
    });
};

export const create = (data) => {
    return prisma.product.create({
        data
    });
};

export const update = (id, data) => {
    return prisma.product.update({
        where: {
            id
        },
        data
    });
};

export const remove = (id) => {
    return prisma.product.delete({
        where: {
            id
        }
    });
};

