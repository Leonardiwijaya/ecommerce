import { z } from "zod";

export const addCartItemSchema = z.object({
    product_id: z.string().uuid(),
    quantity: z.number().int().positive(),
});

export const updateCartItemSchema = z.object({
    quantity: z.number().int().positive(),
});

export const cartParamSchema = z.object({
    id: z.string().uuid(),
});