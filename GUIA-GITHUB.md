# Subir el proyecto a GitHub

Crea un repositorio llamado **entregando-con-amor** en https://github.com/new. Puede ser privado mientras trabajas en él.

## Si usas Git

Abre una terminal dentro de esta carpeta y ejecuta:

```text
git init
git add .
git commit -m "Primera versión de Entregando con amor"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/entregando-con-amor.git
git push -u origin main
```

Sustituye **TU-USUARIO** por tu usuario real. Si el repositorio de GitHub ya tiene archivos, clónalo y copia dentro los archivos de este proyecto antes de hacer el commit; no fuerces el historial.

## Si prefieres subir archivos desde la web

En el repositorio usa **Add file → Upload files**. Sube el contenido de esta carpeta, no el ZIP cerrado. Incluye worker, scripts, cloudflare, los documentos, package.json y los archivos que empiezan por punto.

No hace falta subir dist, worker/index.js ni vista-previa.html: se generan con npm run build. El archivo .gitignore ya los excluye al usar Git. No subas datos de .local-data ni archivos .env con valores reales.

Subir el código a GitHub no cambia por sí solo la web publicada ni concede acceso a Cloudflare o Supabase.
