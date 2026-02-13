import express from 'express';
import authMiddleware from "../../middlewares/authMiddleware.js";
import apiMiddleware from '../../middlewares/fbApiMiddleware.js';
import authController from './authController.js';

const authRoutes = express.Router();

authRoutes.get('/return-user', authMiddleware, authController.returnUser);

authRoutes.get('/validate-session', authMiddleware, authController.validateSession);

authRoutes.post('/register', authController.registerUser);

authRoutes.post('/login', apiMiddleware, authController.loginUser);

authRoutes.post('/logout', authMiddleware, authController.logoutUser);

export default authRoutes;