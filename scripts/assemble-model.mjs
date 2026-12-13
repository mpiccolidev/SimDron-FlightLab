import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const data=Buffer.concat(Array.from({length:8},(_,i)=>readFileSync(new URL('../model-parts/fpv.'+i,import.meta.url))));
const hash=createHash('sha256').update(data).digest('hex');
if(data.length!==6142584||hash!=='3dab65ed9b1f6e1e00a8471f27e3b39b172a49d39721ca9149862ebba306cdf6')throw new Error('GLB integrity check failed: '+hash);
mkdirSync(new URL('../public/models/',import.meta.url),{recursive:true});
writeFileSync(new URL('../public/models/fpv-drone-assembly.glb',import.meta.url),data);
console.log('Verified original GLB:',data.length,'bytes',hash);

const env=Buffer.concat(Array.from({length:6},(_,i)=>readFileSync(new URL('../environment-parts/env.'+i,import.meta.url))));
const envHash=createHash('sha256').update(env).digest('hex');
if(env.length!==4066060||envHash!=='b45c8c2cb979e55e3d24d48713a6519a2f1b91a968df28e81db2d1522139804d')throw Error('Environment integrity check failed: '+envHash);
writeFileSync(new URL('../public/models/environment-v3.glb',import.meta.url),env);
console.log('Verified official environment:',env.length,envHash);

const lp=Buffer.concat(Array.from({length:2},(_,i)=>readFileSync(new URL('../model-parts/lp.'+i,import.meta.url))));
const lpHash=createHash('sha256').update(lp).digest('hex');
if(lp.length!==1266696||lpHash!=='7d2202a1c540bc4e5a5bf4374217443a1bea653312f4f989b86005c37f641e55')throw Error('Low-poly GLB integrity check failed: '+lpHash);
writeFileSync(new URL('../public/models/drone-fpv-lp-v2.glb',import.meta.url),lp);
console.log('Verified low-poly FPV:',lp.length,lpHash);

const parallax=Buffer.concat(Array.from({length:5},(_,i)=>readFileSync(new URL('../model-parts/parallax.'+i,import.meta.url))));
const parallaxHash=createHash('sha256').update(parallax).digest('hex');
if(parallax.length!==3783380||parallaxHash!=='abf33fbbad69af9096ea6901937e7b1a6fd6ce63742494073ad8e81e9b2ea1c1')throw Error('Parallax integrity check failed: '+parallaxHash);
writeFileSync(new URL('../public/models/parallax.glb',import.meta.url),parallax);
console.log('Verified Parallax:',parallax.length,parallaxHash);
