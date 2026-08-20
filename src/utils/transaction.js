import prisma from '../config/prisma.js';

export const transaction = (callback) => {
    return prisma.$transaction(callback);
};