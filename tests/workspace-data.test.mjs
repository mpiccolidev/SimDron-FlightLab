import test from 'node:test';
import assert from 'node:assert/strict';
import {validProfile,validBackup,createBackup,restoreBackup,readDraft,readProfiles,DRAFT_KEY,PROFILE_KEY,SESSION_KEY} from '../src/workspace-data.mjs';
const p={name:'Local',engine:'Legacy',mode:'Acro',device:'USB',rates:[[0,0,0],[0,0,0],[0,0,0]],mid:.5,expo:0,fields:{large:true}};
function storage(){const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}}
test('valid workspace round trip',()=>{const st=storage();const b=createBackup(st,p,[p]);assert.equal(validBackup(b),true);assert.deepEqual(restoreBackup(st,b),{ok:true});assert.deepEqual(readDraft(st,null),p);assert.deepEqual(readProfiles(st),[p]);assert.equal(st.getItem(SESSION_KEY),'[]')});
test('reject malformed profile and unsafe nested keys',()=>{assert.equal(validProfile({...p,device:42}),false);assert.equal(validProfile({...p,mid:1}),false);assert.equal(validProfile({...p,fields:JSON.parse('{"__proto__":{"large":true}}')}),false)});
test('reject unsupported backup versions before writing',()=>{const st=storage();const b=createBackup(st,p,[]);assert.equal(restoreBackup(st,{...b,version:2}).ok,false);assert.equal(st.getItem(DRAFT_KEY),null)});
test('restore rollback on quota failure',()=>{const st=storage();st.setItem(DRAFT_KEY,'old draft');st.setItem(PROFILE_KEY,'old profiles');const set=st.setItem;st.setItem=(k,v)=>{if(k===SESSION_KEY)throw Error('quota');set(k,v)};assert.equal(restoreBackup(st,createBackup(st,p,[p])).ok,false);assert.equal(st.getItem(DRAFT_KEY),'old draft');assert.equal(st.getItem(PROFILE_KEY),'old profiles')});
test('reject duplicate recording IDs',()=>{const st=storage();const b=createBackup(st,p,[]);const s={id:'same',device:'USB',samples:[{t:0,a:[0],b:[]}]};assert.equal(validBackup({...b,recordings:[s,s]}),false)});
test('invalid stored draft falls back safely',()=>{const st=storage();st.setItem(DRAFT_KEY,'{"name":3}');assert.equal(readDraft(st,p),p)});
