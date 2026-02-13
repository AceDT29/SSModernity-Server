# Security

Si encuentras una vulnerabilidad, por favor informa inmediatamente.

Recomendaciones inmediatas si se filtra un secreto:

- Rotar API keys y credenciales de Firebase.
- Cambiar `JWT_SECRET`.
- Revocar el service account y crear uno nuevo.
- Limpiar el historial git con BFG o `git filter-repo` si los secretos fueron commiteados.

Contacto: abrir una issue marcada `security` en el repo.
