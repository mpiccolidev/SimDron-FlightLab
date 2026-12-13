// Passive, generic rigid-body benchmark only; no vehicle or controller integration.
import test from 'node:test';
import assert from 'node:assert/strict';
import RAPIER from '@dimforge/rapier3d-compat';
import * as CANNON from 'cannon-es';
await RAPIER.init();
const dt=1/60,g=9.81;
function rapier(floor=false){
 const w=new RAPIER.World({x:0,y:-g,z:0});w.timestep=dt;
 const b=w.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(0,2,0));
 w.createCollider(RAPIER.ColliderDesc.ball(.25).setRestitution(0),b);
 if(floor)w.createCollider(RAPIER.ColliderDesc.cuboid(5,.1,5).setTranslation(0,-.1,0).setRestitution(0));
 return {step:()=>w.step(),read:()=>[b.translation().y,b.linvel().y],dispose:()=>w.free()};
}
function cannon(floor=false){
 const w=new CANNON.World({gravity:new CANNON.Vec3(0,-g,0)});
 const b=new CANNON.Body({mass:1,shape:new CANNON.Sphere(.25),position:new CANNON.Vec3(0,2,0),linearDamping:0});
 w.addBody(b);
 if(floor)w.addBody(new CANNON.Body({mass:0,shape:new CANNON.Box(new CANNON.Vec3(5,.1,5)),position:new CANNON.Vec3(0,-.1,0)}));
 return {step:()=>w.step(dt),read:()=>[b.position.y,b.velocity.y],dispose:()=>{}};
}
for(const [name,make] of [['Rapier',rapier],['Cannon-es',cannon]]){
 test(name+' passive free fall',()=>{const x=make();try{for(let i=0;i<30;i++)x.step();const [y,v]=x.read();assert.ok(Math.abs(y-(2-g*.5*.5/2))<.06, String(y));assert.ok(Math.abs(v+g*.5)<.05,String(v));}finally{x.dispose()}});
 test(name+' passive sphere settles on a floor',()=>{const x=make(true);try{for(let i=0;i<240;i++)x.step();const [y,v]=x.read();assert.ok(Math.abs(y-.25)<.04,String(y));assert.ok(Math.abs(v)<.08,String(v));}finally{x.dispose()}});
 test(name+' repeated initial conditions agree',()=>{const a=make(true),b=make(true);try{for(let i=0;i<90;i++){a.step();b.step()}assert.deepEqual(a.read(),b.read());}finally{a.dispose();b.dispose()}});
}
