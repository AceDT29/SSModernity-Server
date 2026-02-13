import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import router from './src/Routes/router.js';

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

const app = express();

app.use(express.json());
app.use(cors({ origin: FRONTEND_URL, credentials: true}));
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use('/SSApi', router);

export default app;