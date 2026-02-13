import express from 'express';
import authRoutes from '../modules/auth/authRoutes.js';
import productsRoutes from '../modules/products/productsRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/products', productsRoutes);

export default router;