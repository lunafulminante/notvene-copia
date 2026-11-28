# Desplegar NOTVENCE en Render

## Requisitos

- Un MySQL externo accesible desde Render. Render Blueprints administra PostgreSQL, no MySQL.
- Un usuario MySQL dedicado para la aplicación, con acceso solo a la base de NOTVENCE.
- Acceso a Render y al repositorio GitHub.

No uses el MySQL de `localhost`: Render no puede conectarse a tu computadora. El proveedor externo debe permitir conexiones desde Render y, si ofrece TLS, debes configurarlo con su certificado CA.

Para TiDB Cloud Starter/Essential, usa los datos de conexión del panel de TiDB y activa TLS. Estos clústeres requieren TLS en conexiones públicas y usan certificados de Let's Encrypt. Descarga el certificado raíz ISRG Root X1, súbelo a Render como secret file y configura `NOTVENCE_DB_SSL_CA` con la ruta del archivo.

## Antes de publicar

Hay credenciales OAuth versionadas en Git. Revoca el cliente OAuth y el consentimiento/token anterior desde Google Cloud Console y la configuración de seguridad de la cuenta Google. Quitar los archivos del commit actual no los borra del historial de Git ni invalida las credenciales filtradas.

Los archivos locales se conservan; Git deja de incluirlos en los siguientes commits. No subas `.env`, archivos OAuth ni tokens al repositorio.

## Crear el servicio

1. Confirma los cambios y súbelos a GitHub.
2. En Render, elige **New → Blueprint** y conecta el repositorio `lunafulminante/notvene-copia`.
3. Render leerá `render.yaml`. En la configuración del servicio, introduce las variables de MySQL:
   - `NOTVENCE_DB_HOST`
   - `NOTVENCE_DB_PORT`
   - `NOTVENCE_DB_NAME`
   - `NOTVENCE_DB_USER`
   - `NOTVENCE_DB_PASSWORD`
   - `NOTVENCE_DB_SSL` (`true` para TiDB Cloud Starter/Essential)
   - `NOTVENCE_DB_SSL_CA` (ruta al secret file del certificado CA)
4. Render genera `NOTVENCE_JWT_SECRET`. El correo queda desactivado inicialmente.
5. Despliega y comprueba `https://<servicio>.onrender.com/health`; debe responder `{"status":"ok"}`.

La app también necesita conectarse al MySQL externo desde el entorno de Render. Si el proveedor usa una lista de IP permitidas, añade las direcciones de salida que Render muestra para el servicio.

## Notificaciones Gmail

Después de revocar las credenciales antiguas, crea y autoriza credenciales OAuth nuevas. Guarda el contenido JSON del token como variable secreta `NOTVENCE_GMAIL_TOKEN_JSON` en Render y cambia `NOTVENCE_EMAIL_ENABLED` a `true`. No pegues ese JSON en GitHub ni en el chat.

## App móvil web

El Blueprint también crea el sitio estático `notvence-mobile-web`, que publica la versión web de Expo en `https://notvence-mobile-web.onrender.com`. Usa ese enlace para abrir la interfaz móvil en un navegador; el servicio Python existente continúa atendiendo la API en `https://notvene-copia-1.onrender.com/api`.

El sitio estático compila con `npm ci` y `npm run build:web` dentro de `mobile/`. La URL de la API está configurada por defecto en `mobile/src/api/config.ts`; puedes cambiarla con `EXPO_PUBLIC_API_URL` antes de compilar si usas otro backend.

### Acceso NFC desde la web

El acceso y registro NFC desde el navegador requiere HTTPS, NFC activado y un navegador compatible, como Chrome en Android. En la sección **Cuenta → Acceso NFC**, prepara el tag y luego pulsa **Escribir credencial** para grabar el NTAG215. En iPhone/Safari y en equipos sin Web NFC se debe iniciar sesión con usuario y contraseña.
