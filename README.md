# Entregando con amor

Código completo de la primera versión de la web de cartas digitales.

**Web publicada:** https://entregando-con-amor.aminramos17.workers.dev/

## Qué incluye

- Colecciones para aniversario, amistad, Halloween, Navidad, cumpleaños, mamá, papá y agradecimientos.
- Plantillas gratuitas y muestras premium con animaciones y música opcional.
- Editor con texto, tipografías, color, posición, giro, escala, fotos y stickers SVG.
- Guardado de cartas y lectura mediante enlace y código.
- Inicio con Google mediante Supabase y bienvenida con el nombre de la cuenta. Facebook está deshabilitado.
- Preguntas frecuentes, preferencias de cookies y descarga de cartas como HTML.

Las compras y los anuncios no están activados. Las estadísticas de plantillas usadas se guardan en cada navegador.

## Abrir y trabajar

Requiere Node.js 24 o superior. No hay paquetes externos ni es necesario ejecutar npm install.

1. Abre esta carpeta en tu editor.
2. Ejecuta `npm run dev`.
3. Abre la dirección local que aparece en la consola.

Para revisar únicamente el aspecto, abre **vista-previa.html**. El acceso real con Google se comprueba en la web HTTPS publicada. Los enlaces creados en el servidor local solo funcionan mientras ese servidor esté encendido y en ese equipo.

Comandos:

```text
npm run dev     # Vista local y guardado de cartas de prueba
npm run build   # Genera el Worker listo para Cloudflare
npm test        # Comprueba editor, cartas, autenticación y almacenamiento
```

## Dónde editar

| Archivo | Contenido |
| --- | --- |
| worker/page.html | Diseño, estilos, ilustraciones, plantillas y código del editor |
| worker/auth.js | Flujo de Google/Supabase, sesión y acceso premium |
| worker/api.js | API de cartas, validación y almacenamiento KV |
| scripts/build.mjs | Compila el proyecto sin dependencias |
| scripts/dev.mjs | Servidor local y almacenamiento de pruebas |
| scripts/check*.mjs | Pruebas del comportamiento de la web |
| cloudflare/deployment.json | Referencia de configuración del alojamiento |

**Edita los archivos de worker; los archivos dist/worker.mjs, worker/index.js y vista-previa.html se regeneran al compilar.**

Los gráficos y fotos de muestra incorporados al HTML ya viajan con el código. Algunas fotos ilustrativas se solicitan a Unsplash. No se incluyen cartas privadas ni fotos subidas por visitantes.

## GitHub y colaboración

Consulta **GUIA-GITHUB.md** para subir este código, **CONFIGURACION.md** para configurar el alojamiento y **COLABORAR.md** para trabajar con otra persona.

Las claves privadas, cookies, credenciales de Google y contraseñas se mantienen fuera del repositorio. La lista de nombres de configuración está en **.env.example**.
