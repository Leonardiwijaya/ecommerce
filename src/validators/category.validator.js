import { z } from "zod";

export const categoryQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const createCategorySchema = z.object({
    name: z.string().trim().min(1),
});

export const updateCategorychema = z.object({
    name: z.string().trim().min(1),
});

export const categoryParamSchema = z.object({
    id: z.string().uuid(),
});