import test from 'node:test';import assert from 'node:assert/strict';import {createToyPose,moveToyPose,visualKeys,inspectionRotation,visualGamepad,visualDecoration,blendDecoration,readVisualPose,saveVisualPose,inspectPad,readVisualRotation,saveVisualRotation} from '../src/toy-viewer.mjs';
test('visual preview is stationary without input',()=>{const p=createToyPose();assert.deepEqual(moveToyPose(p,{},.02),p)});
test('decorative movement is bounded and resettable',()=>{let p=createToyPose();for(let i=0;i<300;i++)p=moveToyPose(p,{x:1,y:1,z:-1},.05);assert.deepEqual(p,{x:25,y:15,z:-25});assert.deepEqual(createToyPose(),{x:0,y:.35,z:0})});
test('long frames cannot cause a visual teleport',()=>{assert.deepEqual(moveToyPose(createToyPose(),{x:1},99),{x:.1,y:.35,z:0})});

test('visual keys follow reported model orientation',()=>{for(const [key,expected] of [['KeyW',{x:0,y:0,z:1}],['KeyS',{x:0,y:0,z:-1}],['KeyA',{x:1,y:0,z:0}],['KeyD',{x:-1,y:0,z:0}],['KeyQ',{x:0,y:-1,z:0}],['KeyE',{x:0,y:1,z:0}]])assert.deepEqual(visualKeys(new Set([key])),expected);assert.deepEqual(visualKeys(new Set(['KeyA','KeyD','KeyW','KeyS'])),{x:0,y:0,z:0})});
test('fresh visual pose is identical after movement and reset',()=>{const start=createToyPose();const moved=moveToyPose(start,visualKeys(new Set(['KeyW','KeyE'])),.05);assert.notDeepEqual(moved,start);assert.deepEqual(createToyPose(),start)});

test('manual inspection converts degrees to radians and clamps invalid values',()=>{assert.deepEqual(inspectionRotation({x:90,y:-180,z:0}),{x:Math.PI/2,y:-Math.PI,z:0});assert.deepEqual(inspectionRotation({x:999,y:NaN,z:Infinity}),{x:Math.PI,y:0,z:0});assert.deepEqual(inspectionRotation(),{x:0,y:0,z:0})});

test('standard gamepad maps to bounded visual object coordinates',()=>{assert.deepEqual(visualGamepad({mapping:'standard',axes:[.5,-.8,.4,-1]}),{x:-.4,z:1,y:.8})});
test('missing, nonstandard and small gamepad inputs do not move the object',()=>{for(const device of [null,{mapping:'',axes:[1,1,1,1]},{mapping:'standard',axes:[.02,-.1,0,NaN]}])assert.deepEqual(moveToyPose(createToyPose(),visualGamepad(device),.05),createToyPose())});

test('visual decoration is absent at the floor limit',()=>{assert.deepEqual(visualDecoration(createToyPose(),{x:1,z:1},1),{bob:0,x:0,z:0})});
test('decorative lean returns to level without changing pose',()=>{const p={x:0,y:1,z:0};const d=visualDecoration(p,{x:1,z:1},1);assert.ok(d.x!==0&&d.z!==0);const idle=visualDecoration(p,{},1);assert.ok(idle.x===0&&idle.z===0);assert.deepEqual(p,{x:0,y:1,z:0})});

test('display-only interpolation does not snap on direction change',()=>{const start={bob:0,x:0,z:0},target={bob:.01,x:.12,z:-.12};const next=blendDecoration(start,target,1/60);assert.ok(next.x>0&&next.x<target.x);assert.ok(next.z<0&&next.z>target.z);assert.equal(next.bob,target.bob);assert.deepEqual(start,{bob:0,x:0,z:0})});
test('display-only interpolation settles toward neutral',()=>{let d={bob:0,x:.12,z:-.12};for(let i=0;i<120;i++)d=blendDecoration(d,{bob:0,x:0,z:0},1/60);assert.ok(Math.abs(d.x)<1e-8&&Math.abs(d.z)<1e-8)});

test('reference view reads a copy of the last visual position',()=>{const p={x:2,y:4,z:-3};saveVisualPose(p);const copy=readVisualPose();assert.deepEqual(copy,p);copy.x=8;assert.deepEqual(readVisualPose(),p);saveVisualPose(createToyPose())});
test('positive local X mesh rotation lowers a +Z nose',()=>{const d=visualDecoration({x:0,y:1,z:0},{z:1},0);assert.ok(d.x>0);assert.ok(visualDecoration({x:0,y:1,z:0},{z:-1},0).x<0)});

test('upper half of standard stick display starts at zero and ends at 100',()=>{for(const [v,p] of [[0,0],[-.5,50],[-1,100],[1,0]])assert.equal(inspectPad({mapping:'standard',axes:[0,v]}).upperPercent,p);assert.equal(inspectPad(null).upperPercent,0)});
test('manual orientation snapshot survives view changes',()=>{saveVisualRotation({x:5,y:40,z:2});assert.deepEqual(readVisualRotation(),{x:5,y:40,z:2});saveVisualRotation({x:0,y:0,z:0})});
