import {validProfileContext} from './profile-context.mjs';
export const MAX_SAMPLES=6000;
export function validateSession(s){
 if(!s||typeof s.device!=='string'||s.device.length>512||!Array.isArray(s.samples)||s.samples.length<1||s.samples.length>MAX_SAMPLES)return false;
 if(s.profileContext!==undefined&&!validProfileContext(s.profileContext))return false;
 if(s.profileChanged!==undefined&&(typeof s.profileChanged!=='boolean'||s.profileContext===undefined))return false;
 let last=-1;
 for(const x of s.samples){
  if(!x||!Number.isFinite(x.t)||x.t<0||x.t<last||!Array.isArray(x.a)||!Array.isArray(x.b)||x.a.length>128||x.b.length>256||!x.a.every(v=>Number.isFinite(v)&&v>=-1&&v<=1)||!x.b.every(v=>Number.isFinite(v)&&v>=0&&v<=1))return false;
  last=x.t;
 }
 return true;
}
export function sampleIndex(samples,t){
 if(!samples.length||!Number.isFinite(t)||t<samples[0].t)return -1;
 let lo=0,hi=samples.length-1;
 while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(samples[mid].t<=t)lo=mid;else hi=mid-1;}
 return lo;
}
export function sessionStats(samples){
 const end=samples.at(-1)?.t||0,start=samples[0]?.t||0;
 return {count:samples.length,duration:end,frequency:end>start?(samples.length-1)*1000/(end-start):null,axes:samples.reduce((n,x)=>Math.max(n,x.a.length),0),buttons:samples.reduce((n,x)=>Math.max(n,x.b.length),0)};
}
export function toCsv(samples){
 const {axes,buttons}=sessionStats(samples);
 const header=['time_ms',...Array.from({length:axes},(_,i)=>'axis_'+i),...Array.from({length:buttons},(_,i)=>'button_'+i)];
 return [header.join(','),...samples.map(x=>[x.t.toFixed(3),...Array.from({length:axes},(_,i)=>x.a[i]??''),...Array.from({length:buttons},(_,i)=>x.b[i]??'')].join(','))].join('\r\n');
}

export const MAX_SESSIONS=8;
export function readSessionLibrary(storage){
 try{
  const raw=storage.getItem('flightlab-input-library-v2');
  if(raw!==null){const list=JSON.parse(raw);return Array.isArray(list)?list.filter((x,i)=>typeof x?.id==='string'&&x.id.length>0&&x.id.length<=160&&validateSession(x)&&list.findIndex(y=>y?.id===x.id)===i).slice(0,MAX_SESSIONS):[];}
  const old=JSON.parse(storage.getItem('flightlab-input-session-v1')||'null');
  return validateSession(old)?[{...old,id:'legacy-v1',name:'Original recording'}]:[];
 }catch{return []}
}
export function appendSession(list,session,id,name){
 if(!validateSession(session)||typeof id!=='string'||!id||list.some(x=>x.id===id)||list.length>=MAX_SESSIONS)return null;
 return [...list,{...session,id,name:String(name||'Recording').slice(0,80)}];
}
export function writeSessionLibrary(storage,list){
 try{storage.setItem('flightlab-input-library-v2',JSON.stringify(list));return true}catch{return false}
}
