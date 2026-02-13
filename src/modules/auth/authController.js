import axios from "axios";
import jwt from 'jsonwebtoken';
import { saveUserRecord } from "../../services/userRecordServices.js";
import { adminAuth } from "../../lib/firebaseConfig.js";

const firebaseApiKey = process.env.API_KEY;
const galleta_secret = process.env.JWT_SECRET;

async function returnUser(req, res) {
    try {
        if (!req.user) return res.status(404).json({ ok: false, message: 'User not found' });
        return res.json({ uid: req.user.uid, email: req.user.email });
    } catch (err) {
        console.error('Error returning user:', err);
        return res.status(500).json({ ok: false, message: 'Server error' });
    }
}

async function validateSession(req, res) {
    try {
        return res.json({ ok: true, user: req.user });
    } catch (err) {
        console.error('Validate session error:', err);
        return res.status(500).json({ ok: false, message: 'Server error' });
    }
}

async function registerUser(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ ok: false, message: 'Missing email or password' });
    }

    try {
        // Verifica si el usuario ya existe
        await adminAuth.getUserByEmail(email);
        return res.status(400).json({ ok: false, message: 'El usuario ya existe en SSModernity' });
    } catch (err) {
        if (err.code === 'auth/user-not-found') {
            // El correo no existe, se puede proceder a crear el usuario
            try {
                const userID = await adminAuth.createUser({
                    email,
                    password,
                });
                await saveUserRecord(userID);
                const decodedToken = jwt.sign({ uid: userID.uid, email: userID.email }, galleta_secret, { expiresIn: '7d' });
                return res.send({ ok: true, message: 'User registered successfully in firebase', token: decodedToken });
            } catch (createErr) {
                console.error('Error while creating the user:', createErr);
                return res.status(500).json({ ok: false, error: createErr.message });
            }
        } else {
            console.error('Error in user verification:', err);
            return res.status(500).json({ ok: false, error: err.message });
        }
    }
}

async function loginUser(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ ok: false, message: 'Missing email or password' });
    }
    try {
        const response = await axios.post(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${firebaseApiKey}`, {
            email,
            password,
            returnSecureToken: true
        });
        const { idToken } = response.data;
        const { localId } = response.data;
        const decodedToken = jwt.sign({ uid: localId, email }, galleta_secret, { expiresIn: '7d' });
        return res.json({ ok: true, message: 'User logged in successfully', token: decodedToken });
    } catch (error) {
        console.error('Error logging in:', error.response?.data);
        return res.status(401).json({ ok: false, message: error.response?.data.error.message || 'Authentication failed' });
    }
}

async function logoutUser(req, res) {
    try {
        await adminAuth.revokeRefreshTokens(req.user.uid);
        return res.json({ ok: true, message: 'Cierre de sesion exitoso' });
    } catch (err) {
        console.error('Error in logout:', err);
        return res.status(500).json({ ok: false, error: err.message });
    }
}

export default {
    returnUser,
    validateSession,
    registerUser,
    loginUser,
    logoutUser
}