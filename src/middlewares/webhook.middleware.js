import crypto from 'node:crypto';
import UnauthorizedError from '../errors/UnauthorizedError.js';

export const verifyWebhookSignature = (req, res, next) => {
    const signature = req.headers['x-webhook-signature'];

    if (!signature) {
        throw new UnauthorizedError(
            'Missing webhook signature'
        );
    }

    const payload = JSON.stringify(req.body);

    const expectedSignature = crypto
        .createHmac(
            'sha256',
            process.env.PAYMENT_WEBHOOK_SECRET
        )
        .update(payload)
        .digest('hex');

    const isValid =
        signature.length === expectedSignature.length &&
        crypto.timingSafeEqual(
            Buffer.from(signature),
            Buffer.from(expectedSignature)
        );

    if (!isValid) {
        throw new UnauthorizedError(
            'Invalid webhook signature'
        );
    }

    next();
};