import asyncHandler from "../utils/asyncHandler.js";
import * as authService from '../services/auth.services.js';

export const login = asyncHandler(async (req, res) => {
    const {
        email,
        password
    } = req.validated.body;

    const result = await authService.login({email, password});

    res.json(result);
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

export const me = asyncHandler(async (req, res) => {
    const user = await authService.findProfile(req.user.id);

    res.json(user);
});

export const refresh = asyncHandler(async (req, res) => {
    const { refresh_token } = req.validated.body;

    const token = await authService.refresh(refresh_token);

    res.json(token);
});

export const logout = asyncHandler(async (req, res) => {
    const { refresh_token } = req.validated.body;

    await authService.logout(refresh_token);

    res.json({
        "message": "logout successfully"
    });
});

export const changePassword = asyncHandler(async (req, res) => {
    const id = req.user.id;
    const {current_password, new_password} = req.validated.body;
    

    await authService.changePassword(id, current_password, new_password);

    res.json({
        "message": "Password changed successfully"
    });
});