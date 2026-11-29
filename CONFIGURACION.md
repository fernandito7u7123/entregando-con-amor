# Configuración de alojamiento y Google

La copia contiene el código completo. Los valores privados del servidor se configuran por separado en el alojamiento.

## Cloudflare

1. Compila con **npm run build**. El resultado es **dist/worker.mjs**, un Worker ES module con un export default que contiene fetch.
2. En tu cuenta de Cloudflare, utiliza el Worker correspondiente. La instalación actual se llama **entregando-con-amor**. El archivo generado es el código que se despliega; package.json no publica nada automáticamente.
3. Crea o reutiliza un espacio de **Workers KV** y conéctalo al Worker con el nombre exacto **LETTERS_KV**. Esa conexión permite guardar y leer cartas con fotos.
4. Guarda las variables siguientes en **Settings → Runtime variables and secrets** y despliega la versión. Conserva las conexiones y secretos existentes al actualizar el código.

| Nombre | Valor esperado |
| --- | --- |
| SUPABASE_URL | URL HTTPS de tu proyecto Supabase |
| SUPABASE_ANON_KEY | Clave publicable del mismo proyecto; nunca una service_role |
| AUTH_SESSION_SECRET | Secreto aleatorio de 32 caracteres o más, guardado como Secret |
| AUTH_GOOGLE_ENABLED | true |
| AUTH_FACEBOOK_ENABLED | false |

No cambies AUTH_SESSION_SECRET en cada actualización: cambiarlo invalida las sesiones existentes. No copies claves privadas en el código ni en GitHub.

El archivo cloudflare/deployment.json documenta nombres y archivos, sin contraseñas ni tokens. Si haces una instalación nueva para tu amigo, usa los recursos de su cuenta y las URL de esa instalación.

## Supabase y Google

- En Supabase, configura la dirección principal de la web y permite la ruta exacta **https://TU-WEB/api/auth/callback**. La instalación actual usa **https://entregando-con-amor.aminramos17.workers.dev/api/auth/callback**.
- Habilita Google en los proveedores de autenticación de Supabase.
- El Client ID y el Client Secret de Google se guardan en Supabase. No forman parte de estos archivos.
- En Google Cloud, el regreso OAuth corresponde a **https://TU-PROYECTO.supabase.co/auth/v1/callback**.
- Para permitir cuentas de otras personas, revisa la audiencia y el estado de publicación de tu aplicación de Google; una aplicación en pruebas puede limitar las cuentas que entran.

## Comprobar después de publicar

1. Visita **/api/auth/config**: debe mostrar configured:true y google:true. Los indicadores setup solo informan si la configuración está presente; no revelan los valores.
2. Entra con Google y comprueba la bienvenida con el nombre. En la instalación de Cloudflare el propietario ya mostró una entrada correcta con «Hola, Amin». Esto no prueba el acceso de todas las cuentas externas.
3. Elige una carta gratuita, agrega texto y fotos, crea el enlace y ábrelo en otro navegador.
4. Comprueba cerrar sesión y volver a entrar. Las pruebas automáticas cubren los errores y protecciones; una cuenta real permite verificar el servicio externo.

## Datos y copias

El código se guarda en GitHub; las cartas publicadas permanecen en KV y las cuentas en Supabase. Copiar esta carpeta no copia esos datos ni las sesiones. La copia antigua en Sites se conserva, y los enlaces creados allí mantienen su dirección original.
