// Synthetic presentation schedules for the passive sphere experiment.
export const RENDER_FPS=[30,60,72,90,120];
export const SCENARIOS=['constant','variable','drop'];
export function frameSchedule({fps=72,scenario='constant',seconds=4}={}){
 if(!RENDER_FPS.includes(fps)||!SCENARIOS.includes(scenario)||!Number.isFinite(seconds)||seconds<=0||seconds>60)throw new RangeError('Invalid schedule');
 const frames=[];let t=0;
 while(t<seconds-1e-10){
  const rate=scenario==='drop'&&t>=1&&t<3?30:scenario==='variable'?[fps,30,60,fps][frames.length%4]:fps;
  const next=Math.min(seconds,t+1/rate);
  frames.push(next-t);t=next;
 }
 return frames;
}
export function runSchedule(lab,physicsHz,frames){
 if(!Number.isInteger(physicsHz)||physicsHz<=0)throw new RangeError('Invalid frequency');
 let elapsed=0,steps=0;
 const samples=[];
 for(const frame of frames){
  if(!Number.isFinite(frame)||frame<=0)throw new RangeError('Invalid frame');
  elapsed+=frame;
  const target=Math.floor(elapsed*physicsHz+1e-8);
  const count=target-steps;
  for(let i=0;i<count;i++){lab.step();steps++}
  samples.push({elapsed,frameMs:frame*1000,steps:count,physicsTime:steps/physicsHz,...lab.read()});
 }
 return {steps,elapsed,remainder:elapsed-steps/physicsHz,final:lab.read(),samples};
}
