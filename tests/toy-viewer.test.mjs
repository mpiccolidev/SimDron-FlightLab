import test from 'node:test';import assert from 'node:assert/strict';import {createToyPose,moveToyPose} from '../src/toy-viewer.mjs';
test('visual preview is stationary without input',()=>{const p=createToyPose();assert.deepEqual(moveToyPose(p,{},.02),p)});
test('decorative movement is bounded and resettable',()=>{let p=createToyPose();for(let i=0;i<100;i++)p=moveToyPose(p,{x:1,y:1,z:-1},.05);assert.deepEqual(p,{x:3,y:3,z:-3});assert.deepEqual(createToyPose(),{x:0,y:.35,z:0})});
test('long frames cannot cause a visual teleport',()=>{assert.deepEqual(moveToyPose(createToyPose(),{x:1},99),{x:.1,y:.35,z:0})});
