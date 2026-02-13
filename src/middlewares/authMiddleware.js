import jwt from 'jsonwebtoken';
import { adminAuth } from '../lib/firebaseConfig.js';

export default async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ ok: false, message: 'Missing token in headers' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Obtener el registro completo del usuario desde Firebase Admin
    const userRecord = await adminAuth.getUser(decoded.uid);
    if (!userRecord) return res.status(404).json({ ok: false, message: 'User not found' });

    req.user = userRecord;
    req.tokenPayload = decoded;
    return next();
  } catch (err) {
    console.error('Auth middleware error:', err);
    if (err instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ ok: false, message: 'Invalid token' });
    }
    return res.status(500).json({ ok: false, message: 'Server error' });
  }
}
