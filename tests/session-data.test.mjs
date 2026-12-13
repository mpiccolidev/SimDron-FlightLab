import test from 'node:test';
import assert from 'node:assert/strict';
import {validateSession,sampleIndex,sessionStats,toCsv} from '../src/session-data.mjs';
const samples=[{t:50,a:[-1,0],b:[0]},{t:100,a:[0,1],b:[1]},{t:150,a:[1,0],b:[0]}];
test('valid session',()=>assert.equal(validateSession({device:'USB',samples}),true));
test('reject invalid values and unsorted timestamps',()=>{for(const s of [null,{device:'USB',samples:[]},{device:'USB',samples:[{t:0,a:[2],b:[]}]},{device:'USB',samples:[samples[1],samples[0]]},{device:'USB',samples:[{t:NaN,a:[],b:[]}]}])assert.equal(validateSession(s),false)});
test('replay index',()=>{assert.equal(sampleIndex(samples,0),0);assert.equal(sampleIndex(samples,125),1);assert.equal(sampleIndex(samples,150),2);assert.equal(sampleIndex(samples,999),2);assert.equal(sampleIndex([],0),-1)});
test('observed cadence',()=>assert.deepEqual(sessionStats(samples),{count:3,duration:150,frequency:20,axes:2,buttons:1}));
test('CSV all channels',()=>assert.equal(toCsv(samples),'time_ms,axis_0,axis_1,button_0\r\n50.000,-1,0,0\r\n100.000,0,1,1\r\n150.000,1,0,0'));
