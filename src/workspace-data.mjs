import {validateSession,MAX_SESSIONS,readSessionLibrary} from './session-data.mjs';
export const DRAFT_KEY='flightlab-workspace-draft-v1';
export const PROFILE_KEY='sdl-profiles';
export const SESSION_KEY='flightlab-input-library-v2';
export const MAX_PROFILES=100;
const plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o)&&[Object.prototype,null].includes(Object.getPrototypeOf(o));
const text=(v,n)=>typeof v==='string'&&v.length<=n;
const safeKey=k=>!['__proto__','constructor','prototype'].includes(k)&&k.length<=512;
function jsonValue(v,depth=0){
 if(depth>3)return false;
 if(v===null||typeof v==='boolean'||(typeof v==='number'&&Number.isFinite(v))||text(v,2048))return true;
 if(Array.isArray(v))return v.length<=256&&v.every(x=>jsonValue(x,depth+1));
 return plain(v)&&Object.keys(v).length<=512&&Object.entries(v).every(([k,x])=>safeKey(k)&&jsonValue(x,depth+1));
}
export function validProfile(p){
 return plain(p)&&text(p.name,80)&&text(p.engine,100)&&text(p.mode,100)&&text(p.device,160)&&
 Array.isArray(p.rates)&&p.rates.length===3&&p.rates.every(a=>Array.isArray(a)&&a.length===3&&a.every((n,i)=>Number.isFinite(n)&&n>=0&&n<=(i===2?1:1200)))&&
 Number.isFinite(p.mid)&&p.mid>=.1&&p.mid<=.9&&Number.isFinite(p.expo)&&p.expo>=0&&p.expo<=1&&plain(p.fields)&&jsonValue(p.fields);
}
export function readProfiles(storage){
 try{const p=JSON.parse(storage.getItem(PROFILE_KEY)||'[]');return Array.isArray(p)?p.filter(validProfile).slice(0,MAX_PROFILES):[]}catch{return []}
}
export function readDraft(storage,fallback){
 try{const p=JSON.parse(storage.getItem(DRAFT_KEY)||'null');return validProfile(p)?p:fallback}catch{return fallback}
}
export function validLibrary(list){
 return Array.isArray(list)&&list.length<=MAX_SESSIONS&&new Set(list.map(s=>s?.id)).size===list.length&&list.every(s=>validateSession(s)&&text(s.id,160)&&s.id.length>0&&(s.name===undefined||text(s.name,80))&&(s.createdAt===undefined||(text(s.createdAt,100)&&Number.isFinite(Date.parse(s.createdAt)))));
}
export function createBackup(storage,draft,profiles,now=new Date().toISOString()){
 const recordings=readSessionLibrary(storage);
 const result={format:'flightlab-local-workspace',version:1,createdAt:now,draft,profiles,recordings};
 if(!validBackup(result))throw Error('Workspace contains invalid data; export individual files instead.');
 return result;
}
export function validBackup(b){
 return plain(b)&&b.format==='flightlab-local-workspace'&&b.version===1&&text(b.createdAt,100)&&Number.isFinite(Date.parse(b.createdAt))&&validProfile(b.draft)&&Array.isArray(b.profiles)&&b.profiles.length<=MAX_PROFILES&&b.profiles.every(validProfile)&&validLibrary(b.recordings);
}
export function restoreBackup(storage,b){
 if(!validBackup(b))return {ok:false,error:'Invalid or unsupported workspace backup'};
 const entries=[[DRAFT_KEY,JSON.stringify(b.draft)],[PROFILE_KEY,JSON.stringify(b.profiles)],[SESSION_KEY,JSON.stringify(b.recordings)]];
 let previous;
 try{previous=entries.map(([key])=>[key,storage.getItem(key)])}catch{return {ok:false,error:'Storage unavailable'};}
 const written=[];
 try{for(const [key,value] of entries){storage.setItem(key,value);written.push(key);}return {ok:true};}
 catch{let rollback=true;for(const [key,value] of previous.filter(([key])=>written.includes(key)).reverse()){try{if(value===null)storage.removeItem(key);else storage.setItem(key,value)}catch{rollback=false;}}
 return {ok:false,error:rollback?'Storage write failed; previous data preserved':'Storage write failed and rollback was incomplete. Keep your backup file.'};}
}
