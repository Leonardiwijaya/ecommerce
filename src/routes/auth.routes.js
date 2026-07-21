import express from 'express';
import { login, register, me, refresh, logout } from '../controllers/auth.controller.js';
import validate from '../middlewares/validate.middleware.js';
import { loginSchema, registerSchema, refreshSchema } from '../validators/auth.validator.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router()

router.post('/login', validate(loginSchema), login);
router.post('/register', validate(registerSchema), register);
router.post('/refresh', validate(refreshSchema), refresh);
router.post('/logout', validate(refreshSchema), logout);
router.get('/me', auth, me);


export default router;