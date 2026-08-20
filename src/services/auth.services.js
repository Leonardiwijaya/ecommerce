import * as authRepository from '../repositories/auth.repository.js';
import ConflictError from '../errors/ConflictError.js';
import UnauthorizedError from '../errors/UnauthorizedError.js';
import bcrypt from 'bcrypt';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt.js';
import NotFoundError from '../errors/NotFoundError.js';
import * as refreshTokenRepository from '../repositories/refresh-token.repository.js';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'crypto';
import ValidationError from '../errors/ValidationError.js';
import prisma from "../config/prisma.js";
import { transaction } from '../utils/transaction.js';

export const login = async ({email, password}) => {
    const user = await authRepository.findByEmail(email);
    
    if (!user) {
        throw new UnauthorizedError('Wrong email or password!');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new UnauthorizedError('Wrong Email or password');
    }

    const accessToken = generateAccessToken({
        id: user.id,
        email: user.email,
        role: user.role,
    });

    const jti = randomUUID();

    const refreshToken = generateRefreshToken({
        id: user.id,
        role: user.role,
        jti: jti
    });

    const payload = jwt.decode(refreshToken);

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);

    await transaction(async (tx) => {
        await refreshTokenRepository.create(tx,{
            token: hashedRefreshToken,
            user_id: user.id,
            jti: jti,
            expires_at: new Date(payload.exp * 1000)
        });
    })

    return {
        access_token: accessToken,
        refresh_token: refreshToken,
        token_type: 'Bearer',
    };
};

export const register = async ({
    name,
    email,
    password
}) => {
    const user = await authRepository.findByEmail(email);

    if (user) {
        throw new ConflictError('Email already exists!')
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    return authRepository.create({name, email, password: hashedPassword});
};

export const findProfile = async (id) => {
    const user = await authRepository.findById(id);

    if (!user) {
        throw new NotFoundError('User not found');
    }

    return user;
}

export const refresh = async (token) => {
    const payload = verifyRefreshToken(token);

    const storedRefreshToken = await refreshTokenRepository.findByJti(payload.jti);

    if (!storedRefreshToken) {
        throw new UnauthorizedError('Invalid refresh token');
    }

    const isMatch = await bcrypt.compare(token, storedRefreshToken.token);

    if (!isMatch) {
        throw new UnauthorizedError('Invalid refresh token');
    }

    const user = await authRepository.findById(payload.id);

    if (!user) {
        throw new UnauthorizedError('User not found');
    }

    const accessToken = generateAccessToken({
        id: user.id,
        email: user.email,
        role: user.role,
    });

    const jti = randomUUID();

    const refreshToken = generateRefreshToken({
        id: user.id,
        role: user.role,
        jti,
    });

    const decodedRefreshToken = jwt.decode(refreshToken);

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);

    await transaction(async (tx) => {
        await refreshTokenRepository.deleteById(
            tx,
            storedRefreshToken.id
        );

        await refreshTokenRepository.create(tx, {
            token: hashedRefreshToken,
            user_id: user.id,
            jti,
            expires_at: new Date(
                decodedRefreshToken.exp * 1000
            ),
        });
    });

    return {
        access_token: accessToken,
        refresh_token: refreshToken,
        token_type: 'Bearer',
    };
};

export const logout = async(token) => {
    const payload = verifyRefreshToken(token);

    const storedRefreshToken = await refreshTokenRepository.findByJti(payload.jti);

    if (!storedRefreshToken) {
        throw new UnauthorizedError('Invalid refresh token');
    }

    const isMatch = await bcrypt.compare(token, storedRefreshToken.token);

    if (!isMatch) {
        throw new UnauthorizedError('Invalid refresh token');
    }

    refreshTokenRepository.deleteById(storedRefreshToken.id);
}

export const changePassword = async(id, current_password, new_password) => {
    const user = await authRepository.findByIdWithPassword(id);

    if (!user) {
        throw new NotFoundError('User not found');
    }

    const isMatch = await bcrypt.compare(current_password, user.password);

    if (!isMatch) {
        throw new ValidationError('Current password is incorrect');
    }

    if (current_password === new_password) {
        throw new ConflictError(
            'New password must be different'
        );
    }

    const hashedPassword = await bcrypt.hash(new_password, 10);

    await prisma.$transaction(async (tx) => {
        await authRepository.changePassword(tx, {
            id,
            password: hashedPassword,
        });

        await refreshTokenRepository.deleteByUserId(tx, id);
    });
}