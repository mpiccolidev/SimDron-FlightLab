import React,{useState} from 'react';
import {useRawInput} from './SharedInput';
import {rawMarker} from './profile-context.mjs';
export default function RawCurveMarker({children}){
 const {active}=useRawInput();
 const [channel,C]=useState(0);
 const index=active?.axes.length?Math.min(channel,active.axes.length-1):channel;
 const value=rawMarker(active?.axes,index);
 return <><div className="row"><label>Inspect raw channel <select disabled={!active?.axes.length} value={index} onChange={e=>C(+e.target.value)}>{(active?.axes||[]).map((_,i)=><option key={i} value={i}>A{i}</option>)}</select></label><b>{value===null?'No sample':value.toFixed(3)}</b></div>{children(value)}<p>Live cursor indicates raw stick position on the illustrative curve's input axis. Channel selection is for visual inspection only; no logical flight-axis binding or aircraft command is generated.</p></>;
}
