// Diagnostic metadata only. No conversion to aircraft commands.
const axes=['Roll','Pitch','Yaw'];
const terms=['P','I','D','FF'];
const number=(v,max)=>Number.isFinite(v)&&v>=0&&v<=max;
const text=(v,max)=>typeof v==='string'&&v.length<=max;
export function captureProfileContext(p){
 return {version:1,name:p.name,mode:p.mode,engine:p.engine,rates:p.rates.map(r=>r.slice()),mid:p.mid,expo:p.expo,pid:axes.map(a=>terms.map(k=>number(p.fields[a+k],1000)?p.fields[a+k]:null))};
}
export function validProfileContext(c){
 return !!c&&c.version===1&&text(c.name,80)&&text(c.mode,100)&&text(c.engine,100)&&
 Array.isArray(c.rates)&&c.rates.length===3&&c.rates.every(r=>Array.isArray(r)&&r.length===3&&r.every((v,i)=>number(v,i===2?1:1200)))&&
 number(c.mid,.9)&&c.mid>=.1&&number(c.expo,1)&&Array.isArray(c.pid)&&c.pid.length===3&&c.pid.every(r=>Array.isArray(r)&&r.length===4&&r.every(v=>v===null||number(v,1000)));
}
export function rawMarker(axes,index){
 const v=axes?.[index];
 return Number.isInteger(index)&&index>=0&&Number.isFinite(v)&&v>=-1&&v<=1?v:null;
}
