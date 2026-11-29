import http from 'node:http';
import path from 'node:path';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const built=spawnSync(process.execPath,[path.join(root,'scripts/build.mjs')],{cwd:root,stdio:'inherit'});
if(built.status!==0)process.exit(built.status||1);
const {default:worker}=await import(pathToFileURL(path.join(root,'worker/index.js')));
const store=path.join(root,'.local-data');
const fileFor=key=>{if(!/^letters\/[a-f0-9]{12}$/.test(key))throw Error('Clave local no válida.');return path.join(store,key.slice(8)+'.json');};
const env={LETTERS_KV:{async put(key,value){await mkdir(store,{recursive:true});await writeFile(fileFor(key),value,{encoding:'utf8',flag:'wx'});},async get(key){try{return await readFile(fileFor(key),'utf8')}catch(error){if(error.code==='ENOENT')return null;throw error;}}}};
const portArg=process.argv.find(arg=>arg.startsWith('--port='));
const port=Number(portArg?.slice(7)??4173);
if(!Number.isInteger(port)||port<0||port>65535)throw Error('Puerto no válido.');
const server=http.createServer(async(req,res)=>{try{
 let total=0;const chunks=[];for await(const chunk of req){total+=chunk.length;if(total>4500000){res.writeHead(413);res.end('Las fotos son demasiado grandes.');return;}chunks.push(chunk);}
 const headers=new Headers();for(const [key,value]of Object.entries(req.headers)){if(value!==undefined)headers.set(key,Array.isArray(value)?value.join(', '):value);}
 const method=req.method||'GET';const options={method,headers};if(method!=='GET'&&method!=='HEAD')options.body=Buffer.concat(chunks);
 const request=new Request('http://'+req.headers.host+(req.url||'/'),options);const response=await worker.fetch(request,env);
 res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()));
 }catch(error){console.error('Error en la vista local:',error.message);if(!res.headersSent)res.writeHead(500);res.end('No se pudo completar la operación local.');}});
server.listen(port,'127.0.0.1',()=>{console.log('Vista local: http://127.0.0.1:'+server.address().port);console.log('Las cartas locales se guardan en .local-data y no se suben a GitHub. Google se prueba en la web HTTPS publicada.');});
