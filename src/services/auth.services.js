import * as authRepository from '../repositories/auth.repository.js';
import ConflictError from '../errors/ConflictError.js';
import UnauthorizedError from '../errors/UnauthorizedError.js';

export const login = async ({email, password}) => {
    const user = await authRepository.findByEmail(email);

    if (!user || user.password !== password) {
        throw new UnauthorizedError('Wrong email or password!')
    }

    return user;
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

    return authRepository.create({name, email, password});
};