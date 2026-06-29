import prisma from "../config/prisma.js";

export const findAll = () => {
    return prisma.category.findMany();
};

export const findById = (id) => {
    return prisma.category.findUnique({
        where: {
            id
        }
    });
};

export const create = (data) => {
    return prisma.category.create({
        data
    });
};

export const update = (id, data) => {
    return prisma.category.update({
        where: {
            id
        },
        data
    });
};

export const remove = (id) => {
    return prisma.category.delete({
        where: {
            id
        }
    });
};

