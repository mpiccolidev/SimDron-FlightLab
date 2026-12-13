// One raw browser input source shared across the workspace. No flight commands.
export function createInputSource(read, now) {
 let selected=-1, snapshot={selected,devices:[],active:null,t:0};
 const listeners=new Set();
 function poll(){
  let pads=[];try{pads=Array.from(read()||[]).filter(g=>g?.connected)}catch{}
  const devices=pads.map(g=>({id:g.id,index:g.index}));
  const g=selected===-1?pads[0]:pads.find(p=>p.index===selected);
  const active=g?{id:g.id,index:g.index,mapping:g.mapping||'',axes:Array.from(g.axes),buttons:Array.from(g.buttons,b=>b.value)}:null;
  snapshot={selected,devices,active,t:now()};
  for(const fn of [...listeners])fn();
  return snapshot;
 }
 return {poll,getSnapshot:()=>snapshot,subscribe(fn){listeners.add(fn);return()=>listeners.delete(fn)},select(index){if(!Number.isInteger(index)||index< -1)return;selected=index;poll()}};
}
