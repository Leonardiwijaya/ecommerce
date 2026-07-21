import prisma from "../config/prisma.js";

export const findById = (id) => {
    return prisma.user.findUnique({
        where: {
            id,
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            created_at: true,
            updated_at: true,
        },
    });
};

export const findByIdWithPassword = (id) => {
    return prisma.user.findUnique({
        where: {
            id,
        },
        select: {
            id: true,
            password: true,
        }
    });
}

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

export const changePassword = (db, { id, password }) => {
    return db.user.update({
        where: { id },
        data: { password },
    });
};