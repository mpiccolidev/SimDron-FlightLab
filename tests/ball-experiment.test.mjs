import test from 'node:test';
import assert from 'node:assert/strict';
import {createExperiment,stepExperiment,advanceExperiment,energy,STEP,GRAVITY} from '../src/ball-experiment.mjs';
test('free fall matches analytical height before contact',()=>{let s=createExperiment({height:5});for(let i=0;i<60;i++)s=stepExperiment(s);assert.ok(Math.abs(s.y-(5-.5*GRAVITY*.5**2))<1e-10)});
test('mass does not alter ideal trajectory',()=>{let a=createExperiment({mass:.5}),b=createExperiment({mass:5});for(let i=0;i<40;i++){a=stepExperiment(a);b=stepExperiment(b)}assert.equal(a.y,b.y);assert.equal(a.v,b.v);assert.ok(Math.abs(energy(b).kinetic/energy(a).kinetic-10)<1e-10)});
test('floor stops non-bouncing ball without penetration',()=>{let s=createExperiment({bounce:0});for(let i=0;i<300;i++)s=stepExperiment(s);assert.equal(s.y,0);assert.equal(s.v,0);assert.equal(s.rest,true);assert.equal(s.contacts,1);assert.ok(Math.abs(s.firstContact-Math.sqrt(4/GRAVITY))<=STEP)});
test('bouncing ball ultimately rests and never passes floor',()=>{let s=createExperiment({bounce:.8});for(let i=0;i<3000;i++){s=stepExperiment(s);assert.ok(s.y>=0)}assert.ok(s.rest);assert.ok(s.contacts>1)});
test('fixed step independent of render frame grouping',()=>{let a=createExperiment({height:5}),b=createExperiment({height:5}),x=0,y=0;for(let i=0;i<30;i++){let r=advanceExperiment(a,x,1/60);a=r.state;x=r.accumulator}for(let i=0;i<15;i++){let r=advanceExperiment(b,y,1/30);b=r.state;y=r.accumulator}assert.deepEqual(a,b)});
test('reject invalid experiment',()=>{assert.throws(()=>createExperiment({mass:0}));assert.throws(()=>createExperiment({bounce:2}))});

test('floor restitution does not add mechanical energy',()=>{let s=createExperiment({height:2,bounce:.8});for(let i=0;i<3000&&!s.rest;i++){const before=energy(s);s=stepExperiment(s);const after=energy(s);assert.ok(after.kinetic+after.potential<=before.kinetic+before.potential+1e-9)}assert.ok(s.rest)});

for(const physicsHz of [30,60,72,120,144])test('passive free fall and floor contact at '+physicsHz+' Hz',()=>{let s=createExperiment({height:5,physicsHz,bounce:0});for(let i=0;i<physicsHz/2;i++)s=stepExperiment(s);assert.ok(Math.abs(s.time-.5)<1e-10);assert.ok(Math.abs(s.y-(5-.5*GRAVITY*.5**2))<1e-9);while(!s.rest)s=stepExperiment(s);assert.equal(s.y,0);assert.equal(s.v,0);assert.ok(Math.abs(s.firstContact-Math.sqrt(10/GRAVITY))<=1/physicsHz+1e-10)});
test('reject unsupported passive timestep',()=>assert.throws(()=>createExperiment({physicsHz:0})));
