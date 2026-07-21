import UnauthorizedError from "../errors/UnauthorizedError.js";
import { verifyAccessToken } from "../utils/jwt.js";

export const auth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            throw new UnauthorizedError("Authorization header missing");
        }

        const [type, token] = authHeader.split(" ");

        if (type !== "Bearer" || !token) {
            throw new UnauthorizedError("Invalid token");
        }

        req.user = verifyAccessToken(token);

        next();
    } catch (err) {
        if (err.name === "TokenExpiredError") {
            return next(new UnauthorizedError("Token expired"));
        }

        if (err.name === "JsonWebTokenError") {
            return next(new UnauthorizedError("Invalid token"));
        }

        return next(err);
    }
}