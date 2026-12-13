import {initialize,createPassiveLab,STEP} from './passive-rapier.mjs';
import {writeFile} from 'node:fs/promises';
await initialize();
const cases=[];
for(const mass of [1,2])for(const bounce of [0,.5]){
 const lab=createPassiveLab({mass,height:2,bounce});const samples=[lab.read()];
 try{for(let i=0;i<480;i++){const s=lab.step();if((i+1)%4===0)samples.push(s)}cases.push({mass,bounce,samples})}finally{lab.dispose()}
}
const report={source:'Rapier 0.19.3 / passive sphere',stepSeconds:STEP,units:{time:'s',y:'m',v:'m/s',energy:'J'},cases};
await writeFile('passive-rapier-report.json',JSON.stringify(report,null,2));
