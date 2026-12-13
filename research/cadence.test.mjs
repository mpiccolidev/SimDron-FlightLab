import test from 'node:test';import assert from 'node:assert/strict';
import {frameSchedule,runSchedule,RENDER_FPS,SCENARIOS} from './cadence.mjs';
import {initialize,createPassiveLab,PHYSICS_HZ} from './passive-rapier.mjs';
await initialize();
test('all synthetic schedules cover the same elapsed time',()=>{for(const fps of RENDER_FPS)for(const scenario of SCENARIOS){const frames=frameSchedule({fps,scenario});assert.ok(Math.abs(frames.reduce((a,b)=>a+b,0)-4)<1e-8);assert.ok(frames.every(x=>x>0))}});
test('passive physics at a fixed frequency is independent of presentation schedule',()=>{for(const physicsHz of PHYSICS_HZ){let expected;for(const fps of RENDER_FPS)for(const scenario of SCENARIOS){const lab=createPassiveLab({physicsHz,bounce:.5});try{const r=runSchedule(lab,physicsHz,frameSchedule({fps,scenario}));assert.equal(r.steps,4*physicsHz);assert.ok(Math.abs(r.remainder)<1e-8);if(expected)assert.deepEqual(r.final,expected);else expected=r.final}finally{lab.dispose()}}}});
test('invalid frequencies and schedules are rejected',()=>{assert.throws(()=>createPassiveLab({physicsHz:0}));assert.throws(()=>frameSchedule({fps:0}));assert.throws(()=>frameSchedule({scenario:'unknown'}))});
