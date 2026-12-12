import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const data=Buffer.concat(Array.from({length:8},(_,i)=>readFileSync(new URL('../model-parts/fpv.'+i,import.meta.url))));
const hash=createHash('sha256').update(data).digest('hex');
if(data.length!==6142584||hash!=='3dab65ed9b1f6e1e00a8471f27e3b39b172a49d39721ca9149862ebba306cdf6')throw new Error('GLB integrity check failed: '+hash);
mkdirSync(new URL('../public/models/',import.meta.url),{recursive:true});
writeFileSync(new URL('../public/models/fpv-drone-assembly.glb',import.meta.url),data);
console.log('Verified original GLB:',data.length,'bytes',hash);
