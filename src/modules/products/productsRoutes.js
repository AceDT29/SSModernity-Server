import express from 'express';
import productsController from './productsController.js';
import authMiddleware from '../../middlewares/authMiddleware.js';

const productsRouter = express.Router();

productsRouter.post('/:uid', authMiddleware, productsController.addProductTest);

export default productsRouter;