// Passive sphere-and-floor laboratory; no aircraft or controller integration.
import RAPIER from '@dimforge/rapier3d-compat';
export const STEP=1/120;
export const PHYSICS_HZ=[30,60,72,120,144];
const radius=.25,g=9.81;
let ready;
export function initialize(){return ready??=RAPIER.init()}
export function createPassiveLab({mass=1,height=2,bounce=.5,physicsHz=120}={}){
 if(!PHYSICS_HZ.includes(physicsHz)||!Number.isFinite(mass)||mass<.5||mass>5||!Number.isFinite(height)||height<.5||height>5||!Number.isFinite(bounce)||bounce<0||bounce>.8)throw new RangeError('Invalid passive experiment');
 const world=new RAPIER.World({x:0,y:-g,z:0});const dt=1/physicsHz;world.timestep=dt;
 const queue=new RAPIER.EventQueue(true);
 const body=world.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(0,height+radius,0));
 world.createCollider(RAPIER.ColliderDesc.ball(radius).setMass(mass).setRestitution(bounce).setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS),body);
 world.createCollider(RAPIER.ColliderDesc.cuboid(5,.1,5).setTranslation(0,-.1,0).setRestitution(bounce));
 let steps=0,contacts=0,firstContact=null,closed=false;
 function read(){if(closed)throw Error('Experiment disposed');const y=body.translation().y-radius,v=body.linvel().y;return {time:steps*dt,y,v,mass,height,bounce,contacts,firstContact,rest:body.isSleeping(),potential:mass*g*y,kinetic:.5*mass*v*v}}
 return {read,step(){if(closed)throw Error('Experiment disposed');world.step(queue);steps++;queue.drainCollisionEvents((a,b,started)=>{if(started){contacts++;firstContact??=steps*dt}});return read()},dispose(){if(!closed){closed=true;queue.free();world.free()}}};
}
