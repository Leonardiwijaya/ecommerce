import * as authRepository from '../repositories/auth.repository.js';
import ConflictError from '../errors/ConflictError.js';
import UnauthorizedError from '../errors/UnauthorizedError.js';
import bcrypt from 'bcrypt';
import { generateToken } from '../utils/jwt.js';
import NotFoundError from '../errors/NotFoundError.js';

export const login = async ({email, password}) => {
    const user = await authRepository.findByEmail(email);
    
    if (!user) {
        throw new UnauthorizedError('Wrong email or password!');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new UnauthorizedError('Wrong Email or password');
    }

    const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role,
    });

    return {
        access_token: token,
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