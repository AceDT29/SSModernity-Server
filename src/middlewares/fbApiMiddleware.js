export default function apiMiddleware(req, res, next) {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return res.status(500).json({ ok: false, message: 'Firebase API_KEY no está configurada en el servidor' });
  }
  req.firebaseApiKey = apiKey;
  next();
}