import express from 'express';
import { login, register, me } from '../controllers/auth.controller.js';
import validate from '../middlewares/validate.middleware.js';
import { loginSchema, registerSchema} from '../validators/auth.validator.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router()

router.post('/login', validate(loginSchema), login);
router.post('/register', validate(registerSchema), register);
router.get('/me', auth, me)

export default router;