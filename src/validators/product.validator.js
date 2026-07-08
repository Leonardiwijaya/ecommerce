import { z } from 'zod';

export const createProductSchema = z.object({
    name: z.string().trim().min(1),
    price: z.number().positive(),
    stock: z.number().int().min(0),
    category_id: z.string().uuid(),
});

export const updateProductSchema = createProductSchema.partial();

export const productParamSchema = z.object({
    id: z.string().uuid()
});

export const productQuerySchema = z.object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().default(10),
    search: z.string().optional(),
    category_id: z.string().uuid().optional(),
    min_price: z.coerce.number().min(0).optional(),
    max_price: z.coerce.number().min(0).optional(),
    sort: z.enum([
        'name',
        'price',
        'stock',
        'created_at',
    ]).default('created_at'),
    order: z.enum([
        'asc',
        'desc',
    ]).default('asc'),
});