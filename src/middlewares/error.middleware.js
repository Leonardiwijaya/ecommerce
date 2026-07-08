import { ZodError } from 'zod';

export const errorHandler = (err, req, res, next) => {

    console.error(err);

    if (err instanceof ZodError) {
    return res.status(400).json({
        message: 'Validation failed',
        errors: err.issues,
    });
}

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        message: err.message || 'Internal Server Error',
    });

    next();
};