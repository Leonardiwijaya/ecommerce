import prisma from "../config/prisma.js";

export const create = (token, userId, jti, expiresAt) => {
    return prisma.refreshToken.create({
        data: {
            token,
            user_id: userId,
            jti: jti,
            expires_at: expiresAt,
        },
    });
};

export const findByJti = (jti) => {
    return prisma.refreshToken.findUnique({
        where: {
            jti: jti
        }
    })

}

export const deleteById = (id) => {
    return prisma.refreshToken.delete({
        where: {
            id: id
        }
    })
}

export const deleteByUserId = (db, id) => {
    return db.refreshToken.deleteMany({
        where: {
            user_id: id,
        },
    });
};