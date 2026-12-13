import test from 'node:test';import assert from 'node:assert/strict';import {createToyPose,moveToyPose,visualKeys,inspectionRotation,visualGamepad,visualDecoration} from '../src/toy-viewer.mjs';
test('visual preview is stationary without input',()=>{const p=createToyPose();assert.deepEqual(moveToyPose(p,{},.02),p)});
test('decorative movement is bounded and resettable',()=>{let p=createToyPose();for(let i=0;i<100;i++)p=moveToyPose(p,{x:1,y:1,z:-1},.05);assert.deepEqual(p,{x:3,y:3,z:-3});assert.deepEqual(createToyPose(),{x:0,y:.35,z:0})});
test('long frames cannot cause a visual teleport',()=>{assert.deepEqual(moveToyPose(createToyPose(),{x:1},99),{x:.1,y:.35,z:0})});

test('visual keys follow reported model orientation',()=>{for(const [key,expected] of [['KeyW',{x:0,y:0,z:1}],['KeyS',{x:0,y:0,z:-1}],['KeyA',{x:1,y:0,z:0}],['KeyD',{x:-1,y:0,z:0}],['KeyQ',{x:0,y:-1,z:0}],['KeyE',{x:0,y:1,z:0}]])assert.deepEqual(visualKeys(new Set([key])),expected);assert.deepEqual(visualKeys(new Set(['KeyA','KeyD','KeyW','KeyS'])),{x:0,y:0,z:0})});
test('fresh visual pose is identical after movement and reset',()=>{const start=createToyPose();const moved=moveToyPose(start,visualKeys(new Set(['KeyW','KeyE'])),.05);assert.notDeepEqual(moved,start);assert.deepEqual(createToyPose(),start)});

test('manual inspection converts degrees to radians and clamps invalid values',()=>{assert.deepEqual(inspectionRotation({x:90,y:-180,z:0}),{x:Math.PI/2,y:-Math.PI,z:0});assert.deepEqual(inspectionRotation({x:999,y:NaN,z:Infinity}),{x:Math.PI,y:0,z:0});assert.deepEqual(inspectionRotation(),{x:0,y:0,z:0})});

test('standard gamepad maps to bounded visual object coordinates',()=>{assert.deepEqual(visualGamepad({mapping:'standard',axes:[.5,-.8,0,-1]}),{x:-.5,z:.8,y:1})});
test('missing, nonstandard and small gamepad inputs do not move the object',()=>{for(const device of [null,{mapping:'',axes:[1,1,1,1]},{mapping:'standard',axes:[.02,-.1,0,NaN]}])assert.deepEqual(moveToyPose(createToyPose(),visualGamepad(device),.05),createToyPose())});

test('visual decoration is absent at the floor limit',()=>{assert.deepEqual(visualDecoration(createToyPose(),{x:1,z:1},1),{bob:0,x:0,z:0})});
test('decorative lean returns to level without changing pose',()=>{const p={x:0,y:1,z:0};const d=visualDecoration(p,{x:1,z:1},1);assert.ok(d.x!==0&&d.z!==0);const idle=visualDecoration(p,{},1);assert.ok(idle.x===0&&idle.z===0);assert.deepEqual(p,{x:0,y:1,z:0})});
