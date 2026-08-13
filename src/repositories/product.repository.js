import prisma from "../config/prisma.js";

export const findAll = async ({
    page, 
    limit, 
    search,
    category_id,
    min_price,
    max_price,
    sort,
    order,
}) => {
    const skip = (page - 1) * limit;
    const where = {};
    const orderBy = {
        [sort]: order,
    };

    if (search) {
        where.name = {
            contains: search,
            mode: 'insensitive',
        };
    }

    if (category_id) {
        where.category_id = category_id;
    }

    if (min_price !== undefined || max_price !== undefined) {
        where.price = {};

        if (min_price !== undefined) {
            where.price.gte = min_price;
        }

        if (max_price !== undefined) {
            where.price.lte = max_price;
        }
    }

    const [products, total] = await Promise.all([
        prisma.product.findMany({
            skip,
            take: limit,
            include: {
                category: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
            orderBy: orderBy,
            where: where
        }),
        prisma.product.count({
            where,
        }),
    ]);

    return {
        products,
        total,
    };
};

export const findById = (id) => {
    return prisma.product.findUnique({
        where: {
            id
        },
        include: {
            category: {
                select: {
                    id: true,
                    name: true
                }
            }
        }
    });
};

export const create = ({name, price, stock, category_id}) => {
    return prisma.product.create({
        data: {
            name,
            price,
            stock,
            category_id,
        }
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

export const decreaseStock = (tx, id, quantity) => {
    return tx.product.updateMany({
        where: {
            id,
            stock: {
                gte: quantity,
            },
        },
        data: {
            stock: {
                decrement: quantity,
            },
        },
    });
};

export const increaseStock = (tx, id, quantity) => {
    return tx.product.update({
        where: {
            id,
        },
        data: {
            stock: {
                increment: quantity,
            },
        },
    });
};