import {writeFile} from 'node:fs/promises';
import {initialize,createPassiveLab,PHYSICS_HZ} from './passive-rapier.mjs';
import {frameSchedule,runSchedule,RENDER_FPS,SCENARIOS} from './cadence.mjs';
await initialize();
const args=process.argv.slice(2);
if(args.length!==0&&args.length!==3)throw Error('Use: npm run report:cadence -- 72 30 drop (physicsHz, nominal FPS, schedule)');
const hz=args.length?[Number(args[0])]:PHYSICS_HZ;
const fps=args.length?[Number(args[1])]:RENDER_FPS;
const scenarios=args.length?[args[2]]:SCENARIOS;
const cases=[];
for(const physicsHz of hz)for(const nominalFps of fps)for(const scenario of scenarios){
 const frames=frameSchedule({fps:nominalFps,scenario});
 const lab=createPassiveLab({physicsHz,bounce:.5});
 try{const result=runSchedule(lab,physicsHz,frames);cases.push({physicsHz,nominalFps,scenario,...result})}finally{lab.dispose()}
}
await writeFile('passive-cadence-report.json',JSON.stringify({source:'Synthetic presentation schedule / passive Rapier sphere',units:{elapsed:'s',frameMs:'ms',physicsTime:'s',y:'m',v:'m/s'},cases},null,2));
