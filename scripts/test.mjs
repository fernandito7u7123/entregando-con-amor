import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
for(const file of ['build.mjs','check.mjs','check-auth.mjs','check-templates.mjs','check-cloudflare.mjs']){
 const result=spawnSync(process.execPath,[path.join(root,'scripts',file)],{cwd:root,stdio:'inherit'});
 if(result.error)throw result.error;
 if(result.status!==0)process.exit(result.status||1);
}
console.log('Todas las comprobaciones finalizaron correctamente.');
