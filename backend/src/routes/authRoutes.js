import express from 'express';
import authController from '../controllers/authController.js';
import validate from '../middleware/validateMiddleware.js';
import { registerSchema, loginSchema } from '../utils/schemas.js';

const router = express.Router();

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.get('/checkAuth', authMiddleware, authController.checkAuth);

export default router;
