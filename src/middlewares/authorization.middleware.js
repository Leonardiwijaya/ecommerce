import ForbiddenError from "../errors/ForbiddenError.js";

export default function authorize(role) {
    return (req, res, next) => {
        if (req.user.role !== role) {
            return next(new ForbiddenError());
        }

        next();
        
    };
} 