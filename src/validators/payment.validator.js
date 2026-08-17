import { z } from "zod";

export const createPaymentSchema = z.object({
    order_id: z.string().uuid(),
    method: z.enum([
        "BANK_TRANSFER",
        "E_WALLET",
        "CREDIT_CARD",
    ]),
});

export const paymentParamSchema = z.object({
    id: z.string().uuid(),
});

export const paymentWebhookSchema = z.object({
    payment_id: z.string().uuid(),
    status: z.enum([
        'PAID',
        'FAILED',
    ]),
});