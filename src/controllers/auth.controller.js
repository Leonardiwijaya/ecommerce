import asyncHandler from "../utils/asyncHandler.js";
import * as authService from '../services/auth.services.js';

export const login = asyncHandler(async (req, res) => {
    const {
        email,
        password
    } = req.validated.body;

    await authService.login({
        email,
        password
    });

    res.json({
        "message": "Login successful"
    });
})

export const register = asyncHandler(async (req, res) => {
    const {
        name,
        email,
        password
    } = req.validated.body;

    await authService.register({
        name,
        email,
        password
    });

    res.json({
        "message": "User registered successfully"
    });
})