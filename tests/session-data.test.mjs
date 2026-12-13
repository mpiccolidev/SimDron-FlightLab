import test from 'node:test';
import assert from 'node:assert/strict';
import {validateSession,sampleIndex,sessionStats,toCsv} from '../src/session-data.mjs';
const samples=[{t:50,a:[-1,0],b:[0]},{t:100,a:[0,1],b:[1]},{t:150,a:[1,0],b:[0]}];
test('valid session',()=>assert.equal(validateSession({device:'USB',samples}),true));
test('reject invalid values and unsorted timestamps',()=>{for(const s of [null,{device:'USB',samples:[]},{device:'USB',samples:[{t:0,a:[2],b:[]}]},{device:'USB',samples:[samples[1],samples[0]]},{device:'USB',samples:[{t:NaN,a:[],b:[]}]}])assert.equal(validateSession(s),false)});
test('replay index',()=>{assert.equal(sampleIndex(samples,0),-1);assert.equal(sampleIndex(samples,50),0);assert.equal(sampleIndex(samples,NaN),-1);assert.equal(sampleIndex(samples,125),1);assert.equal(sampleIndex(samples,150),2);assert.equal(sampleIndex(samples,999),2);assert.equal(sampleIndex([],0),-1)});
test('observed cadence',()=>assert.deepEqual(sessionStats(samples),{count:3,duration:150,frequency:20,axes:2,buttons:1}));
test('CSV all channels',()=>assert.equal(toCsv(samples),'time_ms,axis_0,axis_1,button_0\r\n50.000,-1,0,0\r\n100.000,0,1,1\r\n150.000,1,0,0'));

import {readSessionLibrary,appendSession,writeSessionLibrary,MAX_SESSIONS} from '../src/session-data.mjs';
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}};
test('legacy session remains accessible, empty new library does not resurrect deleted session',()=>{const st=storage();st.setItem('flightlab-input-session-v1',JSON.stringify({device:'USB',samples}));assert.equal(readSessionLibrary(st)[0].id,'legacy-v1');assert.equal(writeSessionLibrary(st,[]),true);assert.deepEqual(readSessionLibrary(st),[])});
test('append preserves existing raw sessions and rejects duplicate ids or overflow',()=>{let list=[];for(let i=0;i<MAX_SESSIONS;i++)list=appendSession(list,{device:'USB',samples},String(i),'Test');assert.equal(list.length,MAX_SESSIONS);assert.equal(appendSession(list,{device:'USB',samples},'extra','Test'),null);assert.equal(appendSession(list.slice(0,1),{device:'USB',samples},'0','Test'),null)});
test('quota error is explicit and does not overwrite storage',()=>assert.equal(writeSessionLibrary({setItem(){throw Error('quota')}},[]),false));

test('deduplicate stored recordings without altering original samples',()=>{const st=storage();const s={id:'a',device:'USB',samples};st.setItem('flightlab-input-library-v2',JSON.stringify([s,s]));assert.deepEqual(readSessionLibrary(st),[s])});
