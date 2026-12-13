import React from 'react';
// Standard browser gamepad diagnostics only. No simulation actions.
const controls=[
 {i:0,x:475,y:221,label:'South'},{i:1,x:511,y:183,label:'East'},{i:2,x:439,y:184,label:'West'},{i:3,x:476,y:146,label:'North'},
 {i:4,x:163,y:70,label:'L1'},{i:5,x:475,y:70,label:'R1'},{i:6,x:166,y:34,label:'L2'},{i:7,x:474,y:34,label:'R2'},
 {i:8,x:202,y:129,label:'Select'},{i:9,x:438,y:129,label:'Start'},
 {i:12,x:164,y:158,label:'Up'},{i:13,x:164,y:210,label:'Down'},{i:14,x:140,y:185,label:'Left'},{i:15,x:188,y:185,label:'Right'},
 {i:16,x:320,y:239,label:'Home'}
];
const sticks=[{x:239,y:274,a:0,b:10},{x:400,y:274,a:2,b:11}];
export default function ControllerOverlay({raw,img,children}){
 const valid=img==='dualsense'&&raw.mapping==='standard'&&/dualsense|dualshock|wireless controller|054c|sony/i.test(raw.id);
 const axes=raw.axes||[],buttons=raw.buttons||[];
 return <><div className="controller-art-stage">{children}{valid&&<svg className="controller-live-overlay" viewBox="0 0 640 360" aria-label="Standard browser gamepad raw input indicators" role="img">
 {controls.map(({i,x,y,label})=>{const v=buttons[i];if(v===undefined)return null;return <g key={i}><circle cx={x} cy={y} r={i>=4&&i<=9?10:14} fill={v>.05?'#ffc800':'#222'} fillOpacity={v>.05?.85:.32} stroke={v>.05?'#fff':'#888'} strokeWidth="1.3"/><text x={x} y={y+3} fontSize="8" textAnchor="middle" fill={v>.05?'#111':'#ddd'}>B{i}</text><title>{label}: B{i} = {v.toFixed(2)}</title></g>})}
 {sticks.map(({x,y,a,b})=>{if(axes[a]===undefined||axes[a+1]===undefined)return null;return <g key={a}><circle cx={x} cy={y} r="20" fill="#111" fillOpacity=".55" stroke={buttons[b]>.5?'#ffc800':'#aaa'}/><path d={'M'+(x-16)+' '+y+'H'+(x+16)+' M'+x+' '+(y-16)+'V'+(y+16)} stroke="#888"/><circle cx={x+axes[a]*13} cy={y+axes[a+1]*13} r="5" fill="#ffc800"/><text x={x} y={y+32} fontSize="10" textAnchor="middle" fill="#ffc800">A{a} / A{a+1}</text><title>Raw axes {axes[a].toFixed(3)}, {axes[a+1].toFixed(3)}</title></g>})}
 </svg>}</div><p className="controller-overlay-note">{valid?'Live browser standard mapping · raw channels only.':'Illustration only. Live positional overlay requires a detected Sony-compatible gamepad with browser standard mapping. Other devices retain the raw channel list below.'}</p></>
}