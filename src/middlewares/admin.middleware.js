import ForbiddenError from '../errors/ForbiddenError.js'

export const admin = (req, res, next) => {
    if (req.user.role !== 'ADMIN') {
        throw new ForbiddenError('Admin access required');
    }

    next();
};