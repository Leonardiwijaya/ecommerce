import express from 'express';
import { login, register, me, refresh, logout, changePassword } from '../controllers/auth.controller.js';
import validate from '../middlewares/validate.middleware.js';
import { loginSchema, registerSchema, refreshSchema, changePasswordSchema } from '../validators/auth.validator.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router()

router.post('/login', validate(loginSchema), login);
router.post('/register', validate(registerSchema), register);
router.post('/refresh', validate(refreshSchema), refresh);
router.post('/logout', validate(refreshSchema), logout);
router.get('/me', auth, me);
router.post('/change-password', auth, validate(changePasswordSchema), changePassword);


export default router;