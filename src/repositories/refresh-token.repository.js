import prisma from "../config/prisma.js";

export const create = (tx, data) => {
    return tx.refreshToken.create({
        data,
    });
};

export const findByJti = (jti) => {
    return prisma.refreshToken.findUnique({
        where: {
            jti: jti
        }
    })

}

export const deleteById = (tx, id) => {
    return tx.refreshToken.delete({
        where: {
            id,
        },
    });
};

export const deleteByUserId = (db, id) => {
    return db.refreshToken.deleteMany({
        where: {
            user_id: id,
        },
    });
};