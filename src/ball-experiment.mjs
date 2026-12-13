// Standalone vertical ball-and-floor classroom experiment. No vehicle or input interfaces.
export const STEP=1/120;
export const GRAVITY=9.81;
export function createExperiment({height=2,mass=1,bounce=.5}={}){
 if(!Number.isFinite(height)||height<.5||height>5||!Number.isFinite(mass)||mass<.5||mass>5||!Number.isFinite(bounce)||bounce<0||bounce>.8)throw new RangeError('Invalid experiment');
 return {height,mass,bounce,y:height,v:0,time:0,contacts:0,rest:false,firstContact:null};
}
export function stepExperiment(s){
 if(s.rest)return s;
 let y=s.y+s.v*STEP-.5*GRAVITY*STEP*STEP,v=s.v-GRAVITY*STEP,contacts=s.contacts,firstContact=s.firstContact,rest=false;
 if(y<=0){y=0;contacts++;firstContact??=s.time+STEP;v=Math.sqrt(s.v*s.v+2*GRAVITY*s.y)*s.bounce;if(v<.15){v=0;rest=true}}
 return {...s,y,v,contacts,firstContact,rest,time:s.time+STEP};
}
export function energy(s){return {potential:s.mass*GRAVITY*s.y,kinetic:.5*s.mass*s.v*s.v}}
export function advanceExperiment(s,accumulator,delta){
 let remaining=accumulator+Math.max(0,Math.min(.1,delta)),steps=0;
 while(remaining+1e-12>=STEP&&!s.rest){s=stepExperiment(s);remaining=Math.max(0,remaining-STEP);steps++}
 return {state:s,accumulator:s.rest?0:remaining,steps};
}
