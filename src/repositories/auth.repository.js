import prisma from "../config/prisma.js";

export const findById = (id) => {
    return prisma.user.findUnique({
        where: {
            id,
        },
    });
};

export const findByEmail = (email) => {
    return prisma.user.findUnique({
        where: {
            email,
        },
    });
};

export const create = async ({ name, email, password }) => {
    return prisma.user.create({
        data: {
            name,
            email,
            password
        },
    });
};