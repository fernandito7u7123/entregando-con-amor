import assert from 'node:assert/strict';
import worker from '../worker/index.js';
const entries=new Map();
const config={SUPABASE_URL:'https://auth-test.supabase.co',SUPABASE_ANON_KEY:'test-public-key',AUTH_SESSION_SECRET:'test-only-configuration-key-abcdefghijklmnopqrstuvwxyz',AUTH_GOOGLE_ENABLED:'true',AUTH_FACEBOOK_ENABLED:'false',LETTERS_KV:{async put(k,v){entries.set(k,v)},async get(k){return entries.get(k)??null}}};
for(const env of [config,Object.create(config)]){
 const result=await worker.fetch(new Request('https://letters.test/api/auth/config'),env);
 const data=await result.json();assert.equal(data.google,true);assert.equal(data.facebook,false);
}
const incomplete=await worker.fetch(new Request('https://letters.test/api/auth/config'),{...config,AUTH_SESSION_SECRET:'short-test-key'});
assert.equal((await incomplete.json()).setup.sessionSecret,false);
const body={theme:'love',template:'love-experience-envelope',to:'Prueba',from:'Prueba',body:'Carta de prueba de almacenamiento.',photos:[]};
const saved=await worker.fetch(new Request('https://letters.test/api/letters',{method:'POST',headers:{Origin:'https://letters.test'},body:JSON.stringify(body)}),Object.create(config));
assert.equal(saved.status,201);const {code}=await saved.json();
const loaded=await worker.fetch(new Request('https://letters.test/api/letters/'+code),config);assert.deepEqual(await loaded.json(),body);
console.log('Passed: KV storage, inherited bindings, auth configuration and incomplete-key diagnostic.');
