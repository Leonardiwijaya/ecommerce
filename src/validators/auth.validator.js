import { z } from 'zod';


export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(8),
})

export const registerSchema = z.object({
    name: z.string().trim().min(1),
    email: z.email(),
    password: z.string().min(8),
})

export const refreshSchema = z.object({
    refresh_token: z.string(),
});

export const changePasswordSchema = z.object({
    current_password: z.string().min(8),
    new_password: z.string().min(8),
})