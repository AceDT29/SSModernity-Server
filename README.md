# SSModernity Server

Servidor backend para la aplicación SSModernity (API REST usando Express y Firebase Admin).

## Propósito
Repositorio para exponer endpoints de autenticación y productos. Antes de publicar en GitHub, este branch contiene mejoras de documentación y configuración.

## Requisitos
- Node 18+ (o la versión LTS que uses)
- npm

## Instalación
```bash
npm ci
```

## Scripts útiles
- `npm run dev` — Ejecuta en modo desarrollo (nodemon).
- `npm start` — Ejecuta en producción (`node index.js`).
- `npm run lint` — Ejecuta ESLint.
- `npm run format` — Formatea con Prettier (si está instalado).

## Variables de entorno
Crear un archivo `.env` (no commitear). Ejemplo en `.env.example`.
- `PORT` — puerto (3000 por defecto)
- `FRONTEND_URL` — URL del frontend para CORS
- `API_KEY` — Firebase Web API Key (solo para llamadas REST a Firebase Auth)
- `SERVICE_ACCOUNT` — service account JSON en base64 (recomendado) o
- `SERVICE_ACCOUNT_PATH` — ruta local al JSON (no recomendado en repositorios)
- `FIREBASE_DATABASE_URL` — URL de Realtime Database
- `FIREBASE_STORAGE_BUCKET` — storage bucket
- `JWT_SECRET` — secreto para JWT propios (si se usan)


