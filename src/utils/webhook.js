import crypto from 'crypto';

export const generateSignature = (payload, secret) => {
    return crypto
        .createHmac('sha256', secret)
        .update(payload)
        .digest('hex');
};

export const verifySignature = (payload, signature, secret) => {
    const expectedSignature = generateSignature(
        payload,
        secret
    );

    return crypto.timingSafeEqual(
        Buffer.from(expectedSignature),
        Buffer.from(signature)
    );
};